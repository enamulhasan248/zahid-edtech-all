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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommerceService = void 0;
exports.discountFor = discountFor;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const errors_1 = require("../../common/errors");
const pagination_1 = require("../../common/pagination");
const prisma_service_1 = require("../../infra/prisma.service");
const analytics_service_1 = require("../analytics/analytics.service");
const courses_service_1 = require("../courses/courses.service");
const settings_service_1 = require("../settings/settings.service");
const D = (v) => new db_1.Prisma.Decimal(v);
/** Same discount math as trg_orders_bi, so the checkout shows exactly what the DB will charge. */
function discountFor(c, price) {
    let d = c.discountType === 'PERCENT' ? price.mul(c.discountValue).div(100).toDecimalPlaces(2, db_1.Prisma.Decimal.ROUND_HALF_UP) : c.discountValue;
    if (c.discountType === 'PERCENT' && c.maxDiscountAmount)
        d = db_1.Prisma.Decimal.min(d, c.maxDiscountAmount);
    return db_1.Prisma.Decimal.min(d, price);
}
/** orders, coupons (S-02, S-07, CA-03 use). The DB re-checks every rule at insert (Arch §7.1 step 2). */
let CommerceService = class CommerceService {
    constructor(prisma, settings, analytics) {
        this.prisma = prisma;
        this.settings = settings;
        this.analytics = analytics;
    }
    async purchasable(courseId) {
        const c = await this.prisma.db.course.findFirst({ where: { id: courseId, status: 'PUBLISHED', deletedAt: null } });
        if (!c)
            throw new errors_1.AppError('COURSE_NOT_PURCHASABLE');
        return c;
    }
    /** Pre-check with the DB's error codes (friendly errors); the order insert is the final word. */
    async quote(userId, courseId, code) {
        const course = await this.purchasable(courseId);
        let discount = D(0);
        let couponCode = null;
        if (code) {
            const norm = code.trim().toUpperCase();
            const c = await this.prisma.db.coupon.findFirst({ where: { codeNormalized: norm, deletedAt: null } });
            const now = new Date();
            if (!c)
                throw new errors_1.AppError('COUPON_NOT_FOUND');
            if (!c.isActive)
                throw new errors_1.AppError('COUPON_INACTIVE');
            if (c.startsAt && now < c.startsAt)
                throw new errors_1.AppError('COUPON_NOT_STARTED');
            if (c.endsAt && now >= c.endsAt)
                throw new errors_1.AppError('COUPON_EXPIRED');
            if (c.courseId && c.courseId !== courseId)
                throw new errors_1.AppError('COUPON_NOT_FOR_COURSE');
            if (c.minOrderAmount && course.price.lt(c.minOrderAmount))
                throw new errors_1.AppError('COUPON_MIN_ORDER');
            if (c.maxRedemptions != null && c.activeRedemptions >= c.maxRedemptions)
                throw new errors_1.AppError('COUPON_EXHAUSTED');
            const mine = await this.prisma.db.couponRedemption.count({ where: { couponId: c.id, userId, status: { in: ['RESERVED', 'REDEEMED'] } } });
            if (mine >= c.perUserLimit)
                throw new errors_1.AppError('COUPON_ALREADY_USED');
            discount = discountFor(c, course.price);
            if (discount.lte(0))
                throw new errors_1.AppError('COUPON_NO_DISCOUNT');
            couponCode = c.code;
        }
        const total = course.price.sub(discount);
        const min = await this.settings.number('gateway_min_amount', 10);
        if (total.gt(0) && total.lt(min))
            throw new errors_1.AppError('ORDER_TOTAL_BELOW_GATEWAY_MIN');
        return { courseId, listPrice: (0, courses_service_1.money)(course.price), discountAmount: (0, courses_service_1.money)(discount), totalAmount: (0, courses_service_1.money)(total), couponCode, course };
    }
    /**
     * POST /orders (Idempotency-Key). The price the page showed is sent so a stale page fails (PRICE_MISMATCH);
     * a pending order for the same course and coupon is resumed; with another coupon it is replaced.
     */
    async createOrder(ctx, d) {
        const userId = ctx.userId;
        const pending = await this.prisma.db.order.findFirst({ where: { userId, courseId: d.courseId, status: 'PENDING' } });
        const pendingExpired = !!pending && pending.expiresAt <= new Date();
        const wantCode = d.couponCode?.trim().toUpperCase() || null;
        if (pending && !pendingExpired && (pending.couponCode ?? null) === wantCode && pending.listPrice.eq(d.expectedPrice))
            return this.orderView(pending.id, userId);
        const q = await this.quote(userId, d.courseId, d.couponCode);
        const touchId = await this.analytics.lastTouchOf(userId); // metric #4: revenue by source
        const order = await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            // One pending order per course (DB guard): the old one ends first, which frees its coupon use.
            if (pending)
                await tx.order.update({ where: { id: pending.id }, data: { status: pendingExpired ? 'EXPIRED' : 'CANCELLED' } });
            // DB: EMAIL_NOT_VERIFIED, ALREADY_ENROLLED, OWN_COURSE, PRICE_MISMATCH, TOTAL_MISMATCH, COUPON_* (row-locked), gateway limits;
            // assigns ORD-YYYY-nnnnnn; a 0-BDT total is PAID at once (enrollment, receipt).
            return tx.order.create({
                data: {
                    userId, courseId: d.courseId, listPrice: d.expectedPrice, discountAmount: q.discountAmount, totalAmount: D(d.expectedPrice).sub(q.discountAmount),
                    couponCode: q.couponCode, attributionTouchId: touchId, ip: ctx.ip, userAgent: ctx.userAgent?.slice(0, 500), courseTitle: q.course.title, expiresAt: new Date(),
                },
            });
        }, { action: 'ORDER_CREATED' }).catch((e) => {
            if (e.code === 'P2002')
                throw new errors_1.AppError('DUPLICATE'); // two tabs: one pending order per course (DB guard)
            throw e;
        });
        return this.orderView(order.id, userId);
    }
    async orderView(id, userId) {
        const o = await this.prisma.db.order.findUnique({
            where: { id },
            include: { payments: { orderBy: { initiatedAt: 'asc' } }, refunds: { orderBy: { requestedAt: 'asc' } }, course: { select: { slug: true } } },
        });
        if (!o || (userId && o.userId !== userId))
            throw new errors_1.AppError('NOT_FOUND'); // ownership (S-07)
        const enrolled = !!(await this.prisma.db.enrollment.count({ where: { userId: o.userId, courseId: o.courseId, status: 'ACTIVE' } }));
        return {
            id: o.id, orderNo: o.orderNo, status: o.status, courseId: o.courseId, courseSlug: o.course.slug, courseTitle: o.courseTitle,
            listPrice: (0, courses_service_1.money)(o.listPrice), discountAmount: (0, courses_service_1.money)(o.discountAmount), totalAmount: (0, courses_service_1.money)(o.totalAmount), refundedAmount: (0, courses_service_1.money)(o.refundedAmount),
            couponCode: o.couponCode, currency: o.currency, expiresAt: o.expiresAt, paidAt: o.paidAt, createdAt: o.createdAt, enrolled,
            payments: o.payments.map((p) => ({ id: p.id, tranId: p.tranId, amount: (0, courses_service_1.money)(p.amount), status: p.status, cardType: p.cardType, failureReason: p.failureReason, requiresReview: p.requiresReview, initiatedAt: p.initiatedAt, validatedAt: p.validatedAt, failedAt: p.failedAt })),
            refunds: o.refunds.map((r) => ({ id: r.id, amount: (0, courses_service_1.money)(r.amount), status: r.status, method: r.method, requestedAt: r.requestedAt, completedAt: r.completedAt })),
        };
    }
    // ---- A-05 (platform admin) ----
    async adminOrders(q) {
        const term = q.q?.trim();
        const where = {
            ...(q.status && { status: q.status }),
            courseId: q.courseId,
            ...(term && { OR: [{ orderNo: { contains: term.toUpperCase() } }, { user: { emailNormalized: { contains: term.toLowerCase() } } }] }),
        };
        const [rows, total] = await Promise.all([
            this.prisma.db.order.findMany({ where, orderBy: { createdAt: 'desc' }, ...(0, pagination_1.skipTake)(q), include: { user: { select: { id: true, fullName: true, email: true } }, payments: { orderBy: { initiatedAt: 'desc' }, take: 1, select: { status: true } } } }),
            this.prisma.db.order.count({ where }),
        ]);
        return (0, pagination_1.pageOf)(rows.map((o) => ({ id: o.id, orderNo: o.orderNo, status: o.status, user: o.user, courseId: o.courseId, courseTitle: o.courseTitle, totalAmount: (0, courses_service_1.money)(o.totalAmount), refundedAmount: (0, courses_service_1.money)(o.refundedAmount), couponCode: o.couponCode, paymentStatus: o.payments[0]?.status ?? null, createdAt: o.createdAt, paidAt: o.paidAt })), total, q);
    }
    /** W3-10: everything about one order: attempts, refunds, shares, ledger, raw gateway messages. */
    async adminOrder(id) {
        const base = await this.orderView(id);
        const o = await this.prisma.db.order.findUniqueOrThrow({ where: { id }, include: { user: { select: { id: true, fullName: true, email: true } }, attributionTouch: { select: { channel: true, utmCampaign: true } } } });
        const [earnings, ledger, gateway, redemption] = await Promise.all([
            this.prisma.db.teacherEarning.findMany({ where: { orderId: id }, orderBy: { createdAt: 'asc' } }),
            this.prisma.db.transactionLog.findMany({ where: { orderId: id }, orderBy: { id: 'asc' } }),
            this.prisma.db.paymentGatewayEvent.findMany({ where: { paymentId: { in: base.payments.map((p) => p.id) } }, orderBy: { id: 'asc' }, select: { id: true, eventType: true, tranId: true, gatewayStatus: true, amount: true, signatureValid: true, processingOutcome: true, processingError: true, receivedAt: true, payload: true } }),
            this.prisma.db.couponRedemption.findFirst({ where: { orderId: id } }),
        ]);
        return {
            ...base, user: o.user, attribution: o.attributionTouch, coupon: redemption && { couponId: redemption.couponId, status: redemption.status },
            earnings: earnings.map((e) => ({ teacherId: e.teacherId, entryType: e.entryType, baseAmount: (0, courses_service_1.money)(e.baseAmount), sharePercent: e.sharePercent?.toFixed(2) ?? null, amount: (0, courses_service_1.money)(e.amount), createdAt: e.createdAt })),
            ledger: ledger.map((l) => ({ id: String(l.id), txnType: l.txnType, debit: l.debitAccount, credit: l.creditAccount, amount: (0, courses_service_1.money)(l.amount), teacherId: l.teacherId, occurredAt: l.occurredAt })),
            gatewayEvents: gateway.map((g) => ({ ...g, id: String(g.id), amount: (0, courses_service_1.money)(g.amount) })),
        };
    }
    async myOrders(userId, q) {
        const where = { userId, ...(q.status && { status: q.status }) };
        const [rows, total] = await Promise.all([
            this.prisma.db.order.findMany({ where, orderBy: { createdAt: 'desc' }, ...(0, pagination_1.skipTake)(q), include: { payments: { orderBy: { initiatedAt: 'desc' }, take: 1, select: { status: true } } } }),
            this.prisma.db.order.count({ where }),
        ]);
        return (0, pagination_1.pageOf)(rows.map((o) => ({ id: o.id, orderNo: o.orderNo, status: o.status, courseId: o.courseId, courseTitle: o.courseTitle, totalAmount: (0, courses_service_1.money)(o.totalAmount), refundedAmount: (0, courses_service_1.money)(o.refundedAmount), paymentStatus: o.payments[0]?.status ?? null, createdAt: o.createdAt, paidAt: o.paidAt, expiresAt: o.expiresAt })), total, q);
    }
};
exports.CommerceService = CommerceService;
exports.CommerceService = CommerceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        settings_service_1.SettingsService,
        analytics_service_1.AnalyticsService])
], CommerceService);
//# sourceMappingURL=commerce.service.js.map