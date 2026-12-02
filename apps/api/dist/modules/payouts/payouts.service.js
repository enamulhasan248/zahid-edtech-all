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
exports.PayoutsService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const errors_1 = require("../../common/errors");
const prisma_service_1 = require("../../infra/prisma.service");
const courses_service_1 = require("../courses/courses.service");
const num = (v) => Number(v ?? 0).toFixed(2);
/**
 * course_revenue_shares, teacher_earnings, teacher_payouts; reads transaction_logs (A-08, decision #2).
 * Earnings are written by DB triggers at payment / refund time; the API records rates, payouts and adjustments.
 */
let PayoutsService = class PayoutsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async shares(courseId) {
        const rows = await this.prisma.db.courseRevenueShare.findMany({ where: { courseId }, orderBy: [{ courseId: 'asc' }, { teacherId: 'asc' }, { effectiveFrom: 'desc' }], include: { teacher: { select: { fullName: true } }, course: { select: { title: true } } } });
        return rows.map((r) => ({ id: r.id, courseId: r.courseId, courseTitle: r.course.title, teacherId: r.teacherId, teacherName: r.teacher.fullName, sharePercent: r.sharePercent.toFixed(2), effectiveFrom: r.effectiveFrom, effectiveTo: r.effectiveTo, note: r.note, current: !r.effectiveTo || r.effectiveTo > new Date() }));
    }
    /** New rate: the open row is closed at `effectiveFrom`, then the new one starts (sales use the rate at payment time). */
    async setShare(ctx, d) {
        const from = d.effectiveFrom ?? new Date();
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            await tx.courseRevenueShare.updateMany({ where: { courseId: d.courseId, teacherId: d.teacherId, effectiveTo: null, effectiveFrom: { lt: from } }, data: { effectiveTo: from } });
            // DB: REVENUE_SHARE_OVERLAP, REVENUE_SHARE_OVER_100, REVENUE_SHARE_NOT_A_TEACHER (course row lock)
            await tx.courseRevenueShare.create({ data: { courseId: d.courseId, teacherId: d.teacherId, sharePercent: d.sharePercent, effectiveFrom: from, note: d.note, setById: ctx.userId } });
        }, { action: 'REVENUE_SHARE_SET', reason: d.note });
        return this.shares(d.courseId);
    }
    async balances() {
        const rows = await this.prisma.db.$queryRaw `SELECT * FROM v_teacher_balances ORDER BY balance DESC`;
        return rows.map((r) => ({ teacherId: r.teacher_id, fullName: r.full_name, earned: num(r.earned), paidOut: num(r.paid_out), balance: num(r.balance) }));
    }
    async teacher(teacherId) {
        const [bal, earnings, payouts, shares] = await Promise.all([
            this.balances().then((b) => b.find((x) => x.teacherId === teacherId) ?? { teacherId, earned: '0.00', paidOut: '0.00', balance: '0.00' }),
            this.prisma.db.teacherEarning.findMany({ where: { teacherId }, orderBy: { createdAt: 'desc' }, take: 200, include: { course: { select: { title: true } } } }),
            this.prisma.db.teacherPayout.findMany({ where: { teacherId }, orderBy: { paidAt: 'desc' } }),
            this.prisma.db.courseRevenueShare.findMany({ where: { teacherId }, orderBy: { effectiveFrom: 'desc' }, include: { course: { select: { title: true } } } }),
        ]);
        return {
            ...bal,
            shares: shares.map((s) => ({ courseId: s.courseId, courseTitle: s.course.title, sharePercent: s.sharePercent.toFixed(2), effectiveFrom: s.effectiveFrom, effectiveTo: s.effectiveTo })),
            earnings: earnings.map((e) => ({ id: e.id, courseId: e.courseId, courseTitle: e.course.title, orderId: e.orderId, refundId: e.refundId, entryType: e.entryType, baseAmount: (0, courses_service_1.money)(e.baseAmount), sharePercent: e.sharePercent?.toFixed(2) ?? null, amount: (0, courses_service_1.money)(e.amount), note: e.note, createdAt: e.createdAt })),
            payouts: payouts.map((p) => this.payoutView(p)),
        };
    }
    async recordPayout(ctx, d) {
        // DB: PAYOUT_EXCEEDS_BALANCE (locking read), PAYOUT_FORBIDDEN (platform admins only); ledger TEACHER_PAYOUT.
        const p = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.teacherPayout.create({ data: { teacherId: d.teacherId, amount: d.amount, method: d.method, reference: d.reference, paidAt: d.paidAt ?? new Date(), note: d.note, recordedById: ctx.userId } }), { action: 'PAYOUT_RECORDED' });
        return this.payoutView(p);
    }
    async cancelPayout(ctx, id, reason) {
        const p = await this.prisma.db.teacherPayout.findUnique({ where: { id } });
        if (!p)
            throw new errors_1.AppError('NOT_FOUND');
        const done = p.status === 'CANCELLED' ? p : await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.teacherPayout.update({ where: { id }, data: { status: 'CANCELLED', cancelledAt: new Date(), cancelledById: ctx.userId, cancelReason: reason } }), { action: 'PAYOUT_CANCELLED', reason });
        return this.payoutView(done);
    }
    /** Correction to a teacher's earnings (+ or −); only platform admins (DB: EARNING_ADJUSTMENT_FORBIDDEN). */
    async adjust(ctx, d) {
        const e = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.teacherEarning.create({ data: { teacherId: d.teacherId, courseId: d.courseId, entryType: 'ADJUSTMENT', baseAmount: Math.abs(d.amount), amount: d.amount, note: d.note, createdById: ctx.userId } }), { action: 'EARNING_ADJUSTED', reason: d.note });
        return { id: e.id, amount: (0, courses_service_1.money)(e.amount), entryType: e.entryType };
    }
    /** W3-16: account balances (sum 0), reconciliation (columns must match), latest entries. */
    async ledger(page = 1, pageSize = 50) {
        const [balances, reconciliation, entries, total] = await Promise.all([
            this.prisma.db.$queryRaw `SELECT * FROM v_ledger_balances ORDER BY account`,
            this.reconciliation(),
            this.prisma.db.transactionLog.findMany({ orderBy: { id: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }),
            this.prisma.db.transactionLog.count(),
        ]);
        return {
            balances: balances.map((b) => ({ account: b.account, teacherId: b.teacher_id, debits: num(b.debits), credits: num(b.credits), balance: num(b.balance) })),
            reconciliation,
            entries: { items: entries.map((l) => ({ id: String(l.id), txnRef: l.txnRef, txnType: l.txnType, debit: l.debitAccount, credit: l.creditAccount, amount: (0, courses_service_1.money)(l.amount), orderId: l.orderId, teacherId: l.teacherId, occurredAt: l.occurredAt })), page, pageSize, total },
        };
    }
    async reconciliation() {
        const rows = await this.prisma.db.$queryRaw `SELECT * FROM v_ledger_reconciliation`;
        return rows.map((r) => ({ check: r.check_name, operational: num(r.operational), ledger: num(r.ledger), ok: new db_1.Prisma.Decimal(num(r.operational)).eq(num(r.ledger)) }));
    }
    /** W2-19: a teacher's own shares, earnings and payouts. */
    myEarnings(ctx) {
        return this.teacher(ctx.userId);
    }
    payoutView(p) {
        return { id: p.id, teacherId: p.teacherId, amount: (0, courses_service_1.money)(p.amount), method: p.method, reference: p.reference, status: p.status, paidAt: p.paidAt, note: p.note, cancelledAt: p.cancelledAt, cancelReason: p.cancelReason };
    }
};
exports.PayoutsService = PayoutsService;
exports.PayoutsService = PayoutsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PayoutsService);
//# sourceMappingURL=payouts.service.js.map