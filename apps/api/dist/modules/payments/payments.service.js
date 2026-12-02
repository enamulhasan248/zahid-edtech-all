"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var PaymentsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const node_crypto_1 = require("node:crypto");
const errors_1 = require("../../common/errors");
const env_1 = require("../../config/env");
const prisma_service_1 = require("../../infra/prisma.service");
const job_registry_1 = require("../../jobs/job-registry");
const payment_gateway_1 = require("../../ports/payment-gateway");
const courses_service_1 = require("../courses/courses.service");
const outbox_1 = require("../notifications/outbox");
/** Keys never stored (Arch §6: the store password never leaves the server). */
const SECRET_KEYS = /^(store_passwd|store_password|passwd|password)$/i;
const strip = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => !SECRET_KEYS.test(k)));
const sha = (s) => (0, node_crypto_1.createHash)('sha256').update(s).digest('hex');
const newTranId = () => `T${Date.now().toString(36)}${(0, node_crypto_1.randomBytes)(6).toString('hex')}`.toUpperCase();
/**
 * payments, payment_gateway_events, refunds (X-01, X-02, A-05, A-06). The browser never reports an outcome:
 * only the IPN, the redirect handlers and reconciliation do, each after the gateway's validation API. All of them
 * share `settle()`, so whichever arrives first wins and the rest are no-ops. The DB does the rest on VALIDATED
 * (order PAID, enrollment, coupon, teacher shares, ledger, receipt) and catches duplicates and risky payments.
 */
let PaymentsService = PaymentsService_1 = class PaymentsService {
    constructor(prisma, registry, gateway, env) {
        this.prisma = prisma;
        this.registry = registry;
        this.gateway = gateway;
        this.env = env;
        this.log = new common_1.Logger(PaymentsService_1.name);
    }
    onModuleInit() {
        this.registry.schedule({ id: 'payments.reconcile', queue: 'payments', every: 5 * 60_000 }, () => this.reconcile());
        this.registry.schedule({ id: 'orders.expire', queue: 'maintenance', every: 60_000 }, () => this.expireOrders());
        this.registry.handle('payments', 'REFUND_REQUESTED', (j) => this.sendGatewayRefund(j.data.aggregateId));
    }
    // ------------------------------------------------------------------ start (POST /orders/:id/pay)
    async pay(ctx, orderId) {
        const o = await this.prisma.db.order.findUnique({ where: { id: orderId }, include: { user: { select: { fullName: true, email: true } } } });
        if (!o || o.userId !== ctx.userId)
            throw new errors_1.AppError('NOT_FOUND');
        if (o.status !== 'PENDING')
            throw new errors_1.AppError('ORDER_NOT_PAYABLE');
        const tranId = newTranId();
        // DB: ORDER_EXPIRED, PAYMENT_AMOUNT_MISMATCH, PAYMENT_ATTEMPTS_EXCEEDED (order row locked).
        const payment = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.payment.create({ data: { orderId, tranId, amount: o.totalAmount } }), { action: 'PAYMENT_STARTED' });
        const base = `${this.env.API_PUBLIC_URL}/api/v1/payments/sslcommerz`;
        const request = { tranId, amount: (0, courses_service_1.money)(o.totalAmount), currency: 'BDT', productName: o.courseTitle, customer: { name: o.user.fullName, email: o.user.email }, urls: { success: `${base}/success`, fail: `${base}/fail`, cancel: `${base}/cancel`, ipn: `${base}/ipn` } };
        await this.event('INIT_REQUEST', { paymentId: payment.id, tranId, amount: o.totalAmount, payload: strip(request), outcome: 'PROCESSED' });
        try {
            const session = await this.gateway.initSession(request);
            await this.event('INIT_RESPONSE', { paymentId: payment.id, tranId, payload: strip(session.raw), outcome: 'PROCESSED' });
            await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.payment.update({ where: { id: payment.id }, data: { status: 'PENDING', gatewaySessionKey: session.sessionKey } }), { action: 'PAYMENT_SESSION_CREATED' });
            return { paymentId: payment.id, tranId, gatewayUrl: session.gatewayUrl };
        }
        catch (e) {
            await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.payment.update({ where: { id: payment.id }, data: { status: 'FAILED', failureReason: 'gateway session failed' } }), { action: 'PAYMENT_SESSION_FAILED' });
            this.log.error(`initSession ${tranId}: ${e.message}`);
            throw e;
        }
    }
    // ------------------------------------------------------------------ gateway messages
    /** IPN and the three browser redirects. Returns the order id (for the result page) when known. */
    async handle(kind, body, ip) {
        const tranId = body.tran_id ?? null;
        const valId = body.val_id ?? null;
        const dedupeKey = sha(`${kind}|${tranId}|${valId}|${body.status ?? ''}|${body.verify_sign ?? ''}`);
        const signatureValid = this.gateway.verifySignature(body); // stored with the raw row (frozen afterwards, DB)
        let eventId;
        try {
            eventId = (await this.event(kind, { tranId, valId, gatewayStatus: body.status, amount: body.amount ? new db_1.Prisma.Decimal(body.amount) : undefined, payload: strip(body), dedupeKey, ip, signatureValid, outcome: 'PENDING' })).id;
        }
        catch (e) {
            if (e.code !== 'P2002')
                throw e;
            const p = tranId ? await this.prisma.db.payment.findUnique({ where: { tranId } }) : null;
            return { orderId: p?.orderId ?? null, outcome: 'IGNORED_DUPLICATE' }; // same message twice
        }
        // Only the processing columns may change after the raw insert (trg_pge_bu).
        const finish = (outcome, error) => (0, db_1.withSystem)(this.prisma.db, 'gateway', (tx) => tx.paymentGatewayEvent.update({ where: { id: eventId }, data: { processingOutcome: outcome, processingError: error?.slice(0, 1000), processedAt: new Date() } }));
        if (!signatureValid) {
            await finish('REJECTED_SIGNATURE', 'verify_sign mismatch');
            return { orderId: null, outcome: 'REJECTED_SIGNATURE' };
        }
        const payment = tranId ? await this.prisma.db.payment.findUnique({ where: { tranId } }) : null;
        if (!payment) {
            await finish('ERROR', 'unknown tran_id');
            return { orderId: null, outcome: 'ERROR' };
        }
        await (0, db_1.withSystem)(this.prisma.db, 'gateway', (tx) => tx.paymentGatewayEvent.update({ where: { id: eventId }, data: { paymentId: payment.id } }));
        try {
            let outcome = 'PROCESSED';
            if (kind === 'FAIL_REDIRECT' || kind === 'CANCEL_REDIRECT' || (kind === 'IPN' && /^(FAILED|CANCELLED|EXPIRED)$/.test(body.status ?? ''))) {
                const status = kind === 'CANCEL_REDIRECT' || body.status === 'CANCELLED' ? 'CANCELLED' : 'FAILED';
                await this.markUnpaid(payment.id, status, body.error ?? body.failedreason ?? null);
            }
            else if (valId) {
                outcome = await this.settle(payment.id, valId);
            }
            await finish(outcome);
            return { orderId: payment.orderId, outcome };
        }
        catch (e) {
            await finish('ERROR', e.message);
            throw e;
        }
    }
    /** Validation API → VALIDATED (or the DB's ON_HOLD / DUPLICATE). Idempotent; amount, currency and tran_id must match. */
    async settle(paymentId, valId) {
        const p = await this.prisma.db.payment.findUniqueOrThrow({ where: { id: paymentId } });
        if (['VALIDATED', 'DUPLICATE', 'REJECTED', 'ON_HOLD'].includes(p.status))
            return 'IGNORED_DUPLICATE';
        await this.event('VALIDATION_REQUEST', { paymentId, tranId: p.tranId, valId, payload: { val_id: valId }, outcome: 'PROCESSED' });
        const v = await this.gateway.validate(valId);
        await this.event('VALIDATION_RESPONSE', { paymentId, tranId: v.tranId, valId, gatewayStatus: v.status, amount: new db_1.Prisma.Decimal(v.amount || 0), payload: strip(v.raw), outcome: 'PROCESSED' });
        if (v.status !== 'VALID' && v.status !== 'VALIDATED')
            return 'PENDING';
        if (v.tranId !== p.tranId || v.currency !== 'BDT' || !new db_1.Prisma.Decimal(v.amount).eq(p.amount)) {
            await this.markUnpaid(paymentId, 'FAILED', `validation mismatch: ${v.tranId} ${v.amount} ${v.currency}`);
            return 'REJECTED_AMOUNT';
        }
        await this.validated(paymentId, valId, v);
        return 'PROCESSED';
    }
    async validated(paymentId, valId, v) {
        // DB: PAYMENT_AMOUNT_MISMATCH re-check; risk_level 1 → ON_HOLD; order already paid → DUPLICATE; otherwise the order
        // trigger pays the order, enrolls, redeems the coupon, credits teachers, posts the ledger and queues the receipt (X-02).
        await (0, db_1.withSystem)(this.prisma.db, 'payment-validation', (tx) => tx.payment.update({
            where: { id: paymentId },
            data: {
                status: 'VALIDATED', valId, validatedAmount: new db_1.Prisma.Decimal(v.amount), validatedCurrency: v.currency, storeAmount: v.storeAmount ? new db_1.Prisma.Decimal(v.storeAmount) : null,
                bankTranId: v.bankTranId, cardType: v.cardType, riskLevel: v.riskLevel, riskTitle: v.riskTitle, validatedAt: new Date(), lastCheckedAt: new Date(),
            },
        }));
    }
    markUnpaid(paymentId, status, reason) {
        return (0, db_1.withSystem)(this.prisma.db, 'gateway', async (tx) => {
            const p = await tx.payment.findUniqueOrThrow({ where: { id: paymentId } });
            if (p.status !== 'INITIATED' && p.status !== 'PENDING')
                return; // a later VALID still wins (DB allows FAILED → VALIDATED)
            await tx.payment.update({ where: { id: paymentId }, data: { status, failureReason: reason?.slice(0, 500), failedAt: new Date() } });
        });
    }
    // ------------------------------------------------------------------ A-05 review queue
    async adminPayments(tab, page, pageSize) {
        let ids;
        if (tab === 'review')
            ids = (await this.prisma.db.$queryRaw `SELECT id FROM v_payments_needing_review ORDER BY initiated_at DESC`).map((r) => r.id);
        else if (tab === 'stuck')
            ids = (await this.prisma.db.$queryRaw `SELECT id FROM v_stale_pending_payments ORDER BY initiated_at`).map((r) => r.id);
        else
            ids = (await this.prisma.db.payment.findMany({ where: { status: tab === 'duplicates' ? 'DUPLICATE' : { in: ['FAILED', 'CANCELLED', 'EXPIRED'] } }, orderBy: { initiatedAt: 'desc' }, select: { id: true } })).map((r) => r.id);
        const slice = ids.slice((page - 1) * pageSize, page * pageSize);
        const rows = await this.prisma.db.payment.findMany({ where: { id: { in: slice } }, include: { order: { select: { orderNo: true, userId: true, courseTitle: true, status: true } }, refunds: { where: { status: 'COMPLETED' }, select: { amount: true } } } });
        const byId = new Map(rows.map((r) => [r.id, r]));
        const items = slice.map((id) => byId.get(id)).map((p) => ({
            id: p.id, orderId: p.orderId, orderNo: p.order.orderNo, orderStatus: p.order.status, courseTitle: p.order.courseTitle, userId: p.order.userId, tranId: p.tranId,
            amount: (0, courses_service_1.money)(p.amount), refunded: (0, courses_service_1.money)(p.refunds.reduce((s, r) => s.add(r.amount), new db_1.Prisma.Decimal(0))), status: p.status, riskLevel: p.riskLevel, riskTitle: p.riskTitle,
            requiresReview: p.requiresReview, reviewNote: p.reviewNote, failureReason: p.failureReason, initiatedAt: p.initiatedAt, validatedAt: p.validatedAt,
        }));
        return { items, page, pageSize, total: ids.length };
    }
    /** ON_HOLD → VALIDATED (pays the order, DB) or REJECTED (money owed back). DB: REVIEW_REQUIRED, PAYMENT_INVALID_TRANSITION. */
    async review(ctx, paymentId, decision, note) {
        const p = await this.prisma.db.payment.findUnique({ where: { id: paymentId } });
        if (!p)
            throw new errors_1.AppError('NOT_FOUND');
        await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.payment.update({ where: { id: paymentId }, data: { status: decision === 'release' ? 'VALIDATED' : 'REJECTED', reviewedById: ctx.userId, reviewedAt: new Date(), reviewNote: note } }), { action: decision === 'release' ? 'PAYMENT_RELEASED' : 'PAYMENT_REFUSED', reason: note });
        return (await this.adminPayments('review', 1, 1000)).items.find((x) => x.id === paymentId) ?? { id: paymentId, status: decision === 'release' ? 'VALIDATED' : 'REJECTED' };
    }
    // ------------------------------------------------------------------ jobs
    /** Every 5 min: attempts pending > 15 min are asked about (lost / late IPN); processing refunds are polled. */
    async reconcile() {
        const stale = await this.prisma.db.$queryRaw `SELECT id, tran_id AS tranId FROM v_stale_pending_payments LIMIT 100`;
        let settled = 0;
        for (const s of stale) {
            try {
                await this.event('TRANSACTION_QUERY', { paymentId: s.id, tranId: s.tranId, payload: { tran_id: s.tranId }, outcome: 'PROCESSED' });
                const found = (await this.gateway.queryTransaction(s.tranId)).find((x) => (x.status === 'VALID' || x.status === 'VALIDATED') && x.valId);
                if (found) {
                    if ((await this.settle(s.id, found.valId)) === 'PROCESSED')
                        settled++;
                }
                else
                    await (0, db_1.withSystem)(this.prisma.db, 'payments.reconcile', (tx) => tx.payment.update({ where: { id: s.id }, data: { lastCheckedAt: new Date() } }));
            }
            catch (e) {
                this.log.warn(`reconcile ${s.tranId}: ${e.message}`);
            }
        }
        const refunds = await this.pollRefunds();
        return { checked: stale.length, settled, refunds };
    }
    /** Every minute: PENDING orders past expires_at → EXPIRED (DB releases the coupon). Money arriving later still pays. */
    async expireOrders() {
        const due = await this.prisma.db.$queryRaw `SELECT id FROM v_orders_to_expire LIMIT 500`;
        for (const o of due)
            await (0, db_1.withSystem)(this.prisma.db, 'orders.expire', (tx) => tx.order.updateMany({ where: { id: o.id, status: 'PENDING' }, data: { status: 'EXPIRED' } }));
        return { expired: due.length };
    }
    // ------------------------------------------------------------------ refunds (A-06)
    async requestRefund(ctx, d) {
        const order = await this.prisma.db.order.findUnique({ where: { id: d.orderId } });
        if (!order)
            throw new errors_1.AppError('NOT_FOUND');
        const payment = d.paymentId
            ? await this.prisma.db.payment.findFirst({ where: { id: d.paymentId, orderId: d.orderId } })
            : await this.prisma.db.payment.findFirst({ where: { orderId: d.orderId, status: 'VALIDATED' } });
        if (!payment)
            throw new errors_1.AppError('REFUND_PAYMENT_NOT_CAPTURED');
        if (d.overrideWindow && !d.overrideReason)
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { overrideReason: 'REQUIRED' } });
        const emptiesOrder = order.totalAmount.sub(order.refundedAmount).lte(d.amount); // the refund that empties the order ends access (DB doc default)
        const refund = await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            // DB: REFUND_EXCEEDS_PAID (order-locked, counts open refunds), REFUND_WINDOW_CLOSED, REFUND_PAYMENT_NOT_CAPTURED.
            const r = await tx.refund.create({
                data: { orderId: d.orderId, paymentId: payment.id, amount: d.amount, reason: d.reason, method: d.method, revokeAccess: d.revokeAccess ?? emptiesOrder, overrideWindow: !!d.overrideWindow, overrideReason: d.overrideReason, requestedById: ctx.userId },
            });
            if (d.method === 'MANUAL' && d.externalReference)
                await tx.refund.update({ where: { id: r.id }, data: { status: 'COMPLETED', externalReference: d.externalReference, processedById: ctx.userId, completedAt: new Date() } });
            if (d.method === 'GATEWAY')
                await (0, outbox_1.enqueue)(tx, { eventType: 'REFUND_REQUESTED', aggregateType: 'refund', aggregateId: r.id });
            return r;
        }, { action: 'REFUND_REQUESTED', reason: d.reason });
        return this.refundView(refund.id);
    }
    /** Manual (bKash / bank): the admin records the reference → COMPLETED; triggers update the order, shares, ledger, access. */
    async completeManual(ctx, id, externalReference) {
        const r = await this.prisma.db.refund.findUnique({ where: { id } });
        if (!r)
            throw new errors_1.AppError('NOT_FOUND');
        if (r.status === 'COMPLETED')
            return this.refundView(id);
        await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.refund.update({ where: { id }, data: { status: 'COMPLETED', externalReference, processedById: ctx.userId, completedAt: new Date() } }), { action: 'REFUND_COMPLETED' });
        return this.refundView(id);
    }
    async cancel(ctx, id) {
        const r = await this.prisma.db.refund.findUnique({ where: { id } });
        if (!r)
            throw new errors_1.AppError('NOT_FOUND');
        await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.refund.update({ where: { id }, data: { status: 'CANCELLED', processedById: ctx.userId } }), { action: 'REFUND_CANCELLED' }); // DB: REFUND_INVALID_TRANSITION
        return this.refundView(id);
    }
    /** Worker: ask the gateway to refund; the poll in reconcile() completes it. Safe to re-run. */
    async sendGatewayRefund(refundId) {
        const r = await this.prisma.db.refund.findUnique({ where: { id: refundId }, include: { payment: true } });
        if (!r || r.status !== 'REQUESTED')
            return 'skipped';
        await this.event('REFUND_REQUEST', { paymentId: r.paymentId, tranId: r.payment.tranId, amount: r.amount, payload: { refund_id: r.id, amount: (0, courses_service_1.money)(r.amount) }, outcome: 'PROCESSED' });
        const res = await this.gateway.refund({ bankTranId: r.payment.bankTranId ?? '', amount: (0, courses_service_1.money)(r.amount), refundRef: r.id, remarks: r.reason.slice(0, 200) });
        await this.event('REFUND_RESPONSE', { paymentId: r.paymentId, tranId: r.payment.tranId, payload: strip(res.raw), outcome: 'PROCESSED' });
        await (0, db_1.withSystem)(this.prisma.db, 'refund', (tx) => tx.refund.update({ where: { id: refundId }, data: res.status === 'FAILED' ? { status: 'FAILED', failureReason: 'gateway refused' } : { status: 'PROCESSING', gatewayRefundRef: res.gatewayRefundRef } }));
        return res.status;
    }
    async pollRefunds() {
        const open = await this.prisma.db.refund.findMany({ where: { status: 'PROCESSING', method: 'GATEWAY', gatewayRefundRef: { not: null } }, take: 100, include: { payment: { select: { tranId: true } } } });
        let completed = 0;
        for (const r of open) {
            const s = await this.gateway.refundStatus(r.gatewayRefundRef);
            await this.event('REFUND_QUERY', { paymentId: r.paymentId, tranId: r.payment.tranId, payload: strip(s.raw), outcome: 'PROCESSED' });
            if (s.status === 'PROCESSING')
                continue;
            await (0, db_1.withSystem)(this.prisma.db, 'refund', (tx) => tx.refund.update({ where: { id: r.id }, data: s.status === 'COMPLETED' ? { status: 'COMPLETED', processedById: r.requestedById, completedAt: new Date() } : { status: 'FAILED', failureReason: 'gateway refund failed' } }));
            if (s.status === 'COMPLETED')
                completed++;
        }
        return completed;
    }
    async refundView(id) {
        const r = await this.prisma.db.refund.findUniqueOrThrow({ where: { id }, include: { order: { select: { orderNo: true, status: true, refundedAmount: true } } } });
        return {
            id: r.id, orderId: r.orderId, orderNo: r.order.orderNo, orderStatus: r.order.status, paymentId: r.paymentId, amount: (0, courses_service_1.money)(r.amount), method: r.method, status: r.status,
            reason: r.reason, revokeAccess: r.revokeAccess, overrideWindow: r.overrideWindow, externalReference: r.externalReference, gatewayRefundRef: r.gatewayRefundRef,
            requestedAt: r.requestedAt, completedAt: r.completedAt, refundedTotal: (0, courses_service_1.money)(r.order.refundedAmount),
        };
    }
    async listRefunds(q) {
        const where = q.status ? { status: q.status } : {};
        const [rows, total] = await Promise.all([
            this.prisma.db.refund.findMany({ where, orderBy: { requestedAt: 'desc' }, skip: (q.page - 1) * q.pageSize, take: q.pageSize, select: { id: true } }),
            this.prisma.db.refund.count({ where }),
        ]);
        return { items: await Promise.all(rows.map((r) => this.refundView(r.id))), page: q.page, pageSize: q.pageSize, total };
    }
    // ------------------------------------------------------------------ raw store
    event(eventType, e) {
        return (0, db_1.withSystem)(this.prisma.db, 'gateway', (tx) => tx.paymentGatewayEvent.create({
            data: {
                eventType, paymentId: e.paymentId ?? null, tranId: e.tranId ?? null, valId: e.valId ?? null, gatewayStatus: e.gatewayStatus?.slice(0, 50), amount: e.amount,
                dedupeKey: e.dedupeKey ?? sha(`${eventType}|${e.tranId}|${Date.now()}|${(0, node_crypto_1.randomBytes)(8).toString('hex')}`), payload: e.payload, ip: e.ip ?? null, signatureValid: e.signatureValid, processingOutcome: e.outcome,
            },
        }));
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = PaymentsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(payment_gateway_1.PAYMENT_GATEWAY)),
    __param(3, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        job_registry_1.JobRegistry, Object, Object])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map