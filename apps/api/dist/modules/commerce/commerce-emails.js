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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommerceEmails = void 0;
const common_1 = require("@nestjs/common");
const env_1 = require("../../config/env");
const prisma_service_1 = require("../../infra/prisma.service");
const job_registry_1 = require("../../jobs/job-registry");
const queues_1 = require("../../jobs/queues");
const notifications_service_1 = require("../notifications/notifications.service");
const amount = (d) => Number(d.toFixed(2)).toLocaleString('en-US', { minimumFractionDigits: 2 });
/** Emails for the DB-written outbox events (X-07): receipt, refund notice, payment-review alert. */
let CommerceEmails = class CommerceEmails {
    constructor(registry, prisma, mail, env) {
        this.registry = registry;
        this.prisma = prisma;
        this.mail = mail;
        this.env = env;
    }
    onModuleInit() {
        this.registry.handle('email', 'ORDER_PAID', (j) => this.receipt(j.data));
        this.registry.handle('email', 'REFUND_COMPLETED', (j) => this.refund(j.data));
        this.registry.handle('email', 'PAYMENT_NEEDS_REVIEW', (j) => this.review(j.data));
    }
    async receipt(d) {
        const o = await this.prisma.db.order.findUnique({ where: { id: d.aggregateId }, include: { user: true, course: { select: { slug: true } } } });
        if (!o?.paidAt)
            return 'skipped';
        const l = o.user.preferredLocale;
        return this.mail.sendEmail({
            template: 'receipt', locale: l, to: o.user.email, userId: o.userId, dedupeKey: `receipt:${o.id}`, // never twice (Arch §9)
            data: { name: o.user.fullName, orderNo: o.orderNo, courseTitle: o.courseTitle, amount: amount(o.totalAmount), paidAt: o.paidAt.toLocaleString(l === 'bn' ? 'bn-BD' : 'en-GB', { timeZone: queues_1.TIME_ZONE }), url: `${this.env.WEB_ORIGIN}/${l}/learn/${o.course.slug}` },
        });
    }
    async refund(d) {
        const r = await this.prisma.db.refund.findUnique({ where: { id: d.aggregateId }, include: { order: { include: { user: true } } } });
        if (!r || r.status !== 'COMPLETED')
            return 'skipped';
        const u = r.order.user;
        return this.mail.sendEmail({
            template: 'refund_notice', locale: u.preferredLocale, to: u.email, userId: u.id, dedupeKey: `refund:${r.id}`,
            data: { name: u.fullName, orderNo: r.order.orderNo, courseTitle: r.order.courseTitle, amount: amount(r.amount), accessEnded: r.revokeAccess, url: `${this.env.WEB_ORIGIN}/${u.preferredLocale}/account/orders/${r.orderId}` },
        });
    }
    async review(d) {
        const p = await this.prisma.db.payment.findUnique({ where: { id: d.aggregateId }, include: { order: { select: { orderNo: true } } } });
        if (!p)
            return 'skipped';
        const admins = await this.prisma.db.user.findMany({ where: { role: 'PLATFORM_ADMIN', status: 'ACTIVE' } });
        for (const a of admins)
            await this.mail.sendEmail({
                template: 'payment_review', locale: a.preferredLocale, to: a.email, userId: a.id, dedupeKey: `payment_review:${d.outboxId}:${a.id}`,
                data: { name: a.fullName, orderNo: p.order.orderNo, status: String(d.payload.status ?? p.status), amount: amount(p.amount), url: `${this.env.WEB_ORIGIN}/${a.preferredLocale}/admin/payments` },
            });
        return admins.length;
    }
};
exports.CommerceEmails = CommerceEmails;
exports.CommerceEmails = CommerceEmails = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [job_registry_1.JobRegistry,
        prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService, Object])
], CommerceEmails);
//# sourceMappingURL=commerce-emails.js.map