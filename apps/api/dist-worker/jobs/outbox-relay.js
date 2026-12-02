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
var OutboxRelay_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutboxRelay = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const prisma_service_1 = require("../infra/prisma.service");
const queues_1 = require("./queues");
const queues_service_1 = require("./queues.service");
const INTERVAL_MS = 2000; // Arch §9
const BATCH = 100;
/**
 * Moves PENDING outbox rows to their queue (jobId = outbox id, so a re-add is a no-op) and marks them PUBLISHED,
 * in one transaction: if Redis is down the add fails, the transaction rolls back and the rows wait.
 */
let OutboxRelay = OutboxRelay_1 = class OutboxRelay {
    constructor(prisma, queues) {
        this.prisma = prisma;
        this.queues = queues;
        this.log = new common_1.Logger(OutboxRelay_1.name);
        this.stopped = false;
        this.autoStart = true;
        this.loop = async () => {
            try {
                while (!this.stopped && (await this.relayOnce()) === BATCH)
                    ;
            }
            catch (e) {
                this.log.warn(`relay paused: ${e.message}`);
            }
            if (!this.stopped)
                this.timer = setTimeout(this.loop, INTERVAL_MS);
        };
    }
    onApplicationBootstrap() {
        if (this.autoStart)
            this.loop();
    }
    onApplicationShutdown() {
        this.stopped = true;
        clearTimeout(this.timer);
    }
    /** One batch; returns how many rows it handled. */
    relayOnce() {
        return (0, db_1.withSystem)(this.prisma.db, 'outbox-relay', async (tx) => {
            const rows = await tx.$queryRaw `
        SELECT id, event_type AS eventType, aggregate_type AS aggregateType, aggregate_id AS aggregateId, payload
          FROM outbox_events
         WHERE status = 'PENDING' AND available_at <= UTC_TIMESTAMP(3)
         ORDER BY id LIMIT ${BATCH} FOR UPDATE SKIP LOCKED`;
            const published = [];
            const unroutable = [];
            for (const r of rows) {
                const queue = queues_1.OUTBOX_ROUTES[r.eventType];
                if (!queue) {
                    unroutable.push(r.id);
                    continue;
                }
                const payload = typeof r.payload === 'string' ? JSON.parse(r.payload) : r.payload;
                await this.queues.get(queue).add(r.eventType, { outboxId: String(r.id), aggregateType: r.aggregateType, aggregateId: r.aggregateId, payload }, { ...queues_1.QUEUE_DEFAULTS[queue], jobId: `outbox-${r.id}` });
                published.push(r.id);
            }
            const now = new Date();
            if (published.length)
                await tx.outboxEvent.updateMany({ where: { id: { in: published } }, data: { status: 'PUBLISHED', publishedAt: now, attempts: { increment: 1 } } });
            if (unroutable.length)
                await tx.outboxEvent.updateMany({ where: { id: { in: unroutable } }, data: { status: 'FAILED', lastError: 'no queue for event type' } });
            return rows.length;
        });
    }
};
exports.OutboxRelay = OutboxRelay;
exports.OutboxRelay = OutboxRelay = OutboxRelay_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        queues_service_1.QueuesService])
], OutboxRelay);
//# sourceMappingURL=outbox-relay.js.map