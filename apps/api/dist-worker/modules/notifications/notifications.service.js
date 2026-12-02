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
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const emails_1 = require("@shikhi/emails");
const db_1 = require("@shikhi/db");
const prisma_service_1 = require("../../infra/prisma.service");
const message_channel_1 = require("../../ports/message-channel");
const DONE = new Set(['SENT', 'DELIVERED', 'SUPPRESSED']);
const SECRET_KEYS = /url|token|password/i; // links carry tokens: never stored in notification_logs
/** Sends through the MessageChannel port (X-11) with notification_logs as the delivery record (X-07). Worker only. */
let NotificationsService = class NotificationsService {
    constructor(prisma, channels) {
        this.prisma = prisma;
        this.channels = channels;
    }
    async wasSent(dedupeKey) {
        const l = await this.prisma.db.notificationLog.findUnique({ where: { dedupeKey }, select: { status: true } });
        return !!l && DONE.has(l.status);
    }
    async sendEmail(r) {
        const db = this.prisma.db;
        const channel = this.channels.get('EMAIL');
        const prior = await db.notificationLog.findUnique({ where: { dedupeKey: r.dedupeKey } });
        if (prior && DONE.has(prior.status))
            return 'skipped';
        const safe = Object.fromEntries(Object.entries(r.data).filter(([k]) => !SECRET_KEYS.test(k)));
        const log = prior ??
            (await (0, db_1.withSystem)(db, 'email', (tx) => tx.notificationLog.create({
                data: { channel: 'EMAIL', template: r.template, locale: r.locale, recipient: r.to, userId: r.userId ?? null, dedupeKey: r.dedupeKey, provider: channel.provider, payload: safe },
            })));
        const suppressed = await db.notificationSuppression.findUnique({
            where: { channel_addressNormalized: { channel: 'EMAIL', addressNormalized: r.to.trim().toLowerCase() } },
        });
        if (suppressed) {
            await (0, db_1.withSystem)(db, 'email', (tx) => tx.notificationLog.update({ where: { id: log.id }, data: { status: 'SUPPRESSED' } }));
            return 'suppressed';
        }
        try {
            const { providerMessageId } = await channel.send({ to: r.to, ...(0, emails_1.renderEmail)(r.template, r.locale, r.data) });
            await (0, db_1.withSystem)(db, 'email', (tx) => tx.notificationLog.update({ where: { id: log.id }, data: { status: 'SENT', sentAt: new Date(), providerMessageId, attempts: { increment: 1 } } }));
            return 'sent';
        }
        catch (e) {
            await (0, db_1.withSystem)(db, 'email', (tx) => tx.notificationLog.update({ where: { id: log.id }, data: { status: 'FAILED', attempts: { increment: 1 }, lastError: String(e.message).slice(0, 1000) } }));
            throw e; // BullMQ retries (email: 5, exponential from 30 s)
        }
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(message_channel_1.MESSAGE_CHANNELS)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, Function])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map