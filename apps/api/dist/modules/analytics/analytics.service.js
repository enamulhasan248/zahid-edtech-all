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
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const node_crypto_1 = require("node:crypto");
const env_1 = require("../../config/env");
const prisma_service_1 = require("../../infra/prisma.service");
const queues_1 = require("../../jobs/queues");
const channel_1 = require("./channel");
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|curl|wget|python-requests/i;
const MAX_ENGAGED_MS = 30 * 60_000;
const dhakaDay = (d = new Date()) => d.toLocaleDateString('en-CA', { timeZone: queues_1.TIME_ZONE });
/** X-06 / metric #1: attribution touches. Events, rollups and dashboards arrive in BE-5.4. */
let AnalyticsService = class AnalyticsService {
    constructor(prisma, env) {
        this.prisma = prisma;
        this.env = env;
    }
    /** IPs are stored only as an HMAC with a daily salt (Arch §6 Personal data). */
    hashIp(ip, day = dhakaDay()) {
        return ip ? (0, node_crypto_1.createHmac)('sha256', this.env.IP_HASH_SECRET).update(`${day}|${ip}`).digest('hex') : null;
    }
    async recordTouch(ctx, t) {
        const ownHost = new URL(this.env.WEB_ORIGIN).hostname;
        await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.attributionTouch.create({
            data: {
                anonymousId: t.anonId,
                userId: ctx.userId,
                channel: (0, channel_1.channelOf)(t, ownHost),
                utmSource: t.utmSource, utmMedium: t.utmMedium, utmCampaign: t.utmCampaign, utmContent: t.utmContent, utmTerm: t.utmTerm,
                fbclid: t.fbclid, gclid: t.gclid, ttclid: t.ttclid,
                referrer: t.referrer,
                landingPath: t.landingPath,
                ipHash: this.hashIp(ctx.ip),
                userAgent: ctx.userAgent?.slice(0, 500),
            },
        }));
    }
    /** At signup: claim the visitor's anonymous touches; first and last (signup) touch for users (X-06). */
    async linkTouches(tx, anonId, userId) {
        const touches = await tx.attributionTouch.findMany({ where: { anonymousId: anonId, userId: null }, orderBy: [{ occurredAt: 'asc' }, { id: 'asc' }], select: { id: true } });
        if (!touches.length)
            return { first: null, last: null };
        await tx.attributionTouch.updateMany({ where: { id: { in: touches.map((t) => t.id) } }, data: { userId } });
        return { first: touches[0].id, last: touches[touches.length - 1].id };
    }
    /**
     * POST /analytics/events (#2, #3): server time is the truth. Bots are dropped, client time is clamped to the last
     * 24 h, engaged time to 30 min, and `event_uid` makes a re-sent batch a no-op.
     */
    async ingest(ctx, events) {
        if (BOT.test(ctx.userAgent ?? '') || !ctx.userAgent)
            return { accepted: 0 };
        const now = Date.now();
        const anonIds = [...new Set(events.map((e) => e.anonId))];
        const touches = await this.prisma.db.attributionTouch.findMany({ where: { anonymousId: { in: anonIds } }, orderBy: { id: 'desc' }, select: { id: true, anonymousId: true } });
        const touchOf = new Map();
        for (const t of touches)
            if (!touchOf.has(t.anonymousId))
                touchOf.set(t.anonymousId, t.id);
        const device = /tablet|ipad/i.test(ctx.userAgent) ? 'tablet' : /mobi|android|iphone/i.test(ctx.userAgent) ? 'mobile' : 'desktop';
        const rows = events.map((e) => {
            const t = e.occurredAt ? new Date(e.occurredAt).getTime() : NaN;
            const occurredAt = new Date(Number.isFinite(t) && t <= now && t >= now - 86400_000 ? t : now);
            return {
                eventUid: e.eventUid, eventName: e.name, anonymousId: e.anonId, userId: ctx.userId, sessionId: e.sessionId, touchId: touchOf.get(e.anonId) ?? null,
                courseId: e.courseId, nodeId: e.nodeId, pagePath: e.pagePath?.slice(0, 1000), engagedMs: e.engagedMs == null ? null : Math.min(Math.max(0, Math.round(e.engagedMs)), MAX_ENGAGED_MS),
                locale: ctx.locale, deviceType: device, properties: (e.properties ?? undefined), occurredAt,
            };
        });
        const r = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.analyticsEvent.createMany({ data: rows, skipDuplicates: true }));
        return { accepted: r.count };
    }
    /** Latest touch of a user, for orders.attribution_touch_id (metric #4). */
    async lastTouchOf(userId) {
        return (await this.prisma.db.attributionTouch.findFirst({ where: { userId }, orderBy: { id: 'desc' }, select: { id: true } }))?.id ?? null;
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, Object])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map