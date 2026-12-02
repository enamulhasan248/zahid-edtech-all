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
var OpsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpsService = exports.SETTINGS = void 0;
exports.dumpArgs = dumpArgs;
const client_s3_1 = require("@aws-sdk/client-s3");
const lib_storage_1 = require("@aws-sdk/lib-storage");
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const node_child_process_1 = require("node:child_process");
const node_zlib_1 = require("node:zlib");
const errors_1 = require("../../common/errors");
const env_1 = require("../../config/env");
const prisma_service_1 = require("../../infra/prisma.service");
const redis_1 = require("../../infra/redis");
const job_registry_1 = require("../../jobs/job-registry");
const queues_1 = require("../../jobs/queues");
const queues_service_1 = require("../../jobs/queues.service");
const payouts_service_1 = require("../payouts/payouts.service");
/** Policy values an admin may change (W3-22), with sane bounds. The DB triggers read the same rows. */
exports.SETTINGS = {
    order_ttl_minutes: { min: 5, max: 1440 },
    refund_window_days: { min: 0, max: 60 },
    gateway_min_amount: { min: 1, max: 1000 },
    gateway_max_amount: { min: 1000, max: 5_000_000 },
    max_payment_attempts: { min: 1, max: 50 },
    max_login_failures: { min: 3, max: 20 },
    lockout_minutes: { min: 1, max: 1440 },
};
const PURGE = [
    { table: 'auth_events', column: 'created_at', months: 12 },
    { table: 'media_access_logs', column: 'created_at', months: 12 },
    { table: 'analytics_events', column: 'received_at', months: 13 },
];
/** mysqldump arguments for a consistent, non-locking logical dump (X-09). Password goes via MYSQL_PWD, never argv. */
function dumpArgs(databaseUrl) {
    const u = new URL(databaseUrl);
    return {
        args: ['--single-transaction', '--quick', '--routines', '--triggers', '--events', '--set-gtid-purged=OFF', '--no-tablespaces', '-h', u.hostname, '-P', u.port || '3306', '-u', decodeURIComponent(u.username), u.pathname.slice(1)],
        password: decodeURIComponent(u.password),
    };
}
/** Admin operations (W3-22, W3-24, W3-25) and the night jobs: ledger check, log purge, DB backup. */
let OpsService = OpsService_1 = class OpsService {
    constructor(prisma, redis, registry, queues, payouts, env) {
        this.prisma = prisma;
        this.redis = redis;
        this.registry = registry;
        this.queues = queues;
        this.payouts = payouts;
        this.env = env;
        this.log = new common_1.Logger(OpsService_1.name);
    }
    onModuleInit() {
        this.registry.schedule({ id: 'ledger.reconcile', queue: 'analytics', pattern: '0 1 * * *' }, () => this.ledgerCheck());
        this.registry.schedule({ id: 'db.backup', queue: 'maintenance', pattern: '0 2 * * *' }, () => this.backup());
        this.registry.schedule({ id: 'logs.purge', queue: 'maintenance', pattern: '0 3 * * 0' }, () => this.purgeLogs());
    }
    // ---- night jobs ----
    /** 01:00: the ledger must agree with payments, refunds and balances; coupon counters with redemptions. */
    async ledgerCheck() {
        const reconciliation = await this.payouts.reconciliation();
        const drift = await this.prisma.db.$queryRaw `SELECT * FROM v_coupon_counter_drift`;
        const result = { at: new Date().toISOString(), ok: reconciliation.every((r) => r.ok) && drift.length === 0, reconciliation, couponDrift: drift.map((d) => ({ couponId: d.id, code: d.code, counter: Number(d.active_redemptions), actual: Number(d.actual) })) };
        await this.redis.client.set('ops:ledger-check', JSON.stringify(result)).catch(() => undefined);
        if (!result.ok)
            this.log.error(`ledger reconciliation mismatch: ${JSON.stringify(result)}`); // alert (Sentry: BE-6.1)
        return result;
    }
    /** 03:00 Sunday: only the purgeable logs, and only with @app_allow_log_purge (money and audit logs never). */
    async purgeLogs() {
        const deleted = {};
        for (const p of PURGE) {
            let total = 0;
            for (;;) {
                const n = await (0, db_1.withSystem)(this.prisma.db, 'logs.purge', async (tx) => {
                    await tx.$executeRaw `SET @app_allow_log_purge = 1`;
                    try {
                        return await tx.$executeRawUnsafe(`DELETE FROM ${p.table} WHERE ${p.column} < UTC_TIMESTAMP(3) - INTERVAL ${p.months} MONTH LIMIT 5000`);
                    }
                    finally {
                        await tx.$executeRaw `SET @app_allow_log_purge = NULL`;
                    }
                });
                total += n;
                if (n < 5000)
                    break;
            }
            deleted[p.table] = total;
        }
        return deleted;
    }
    /** 02:00: mysqldump → gzip → S3 backups bucket (on top of RDS snapshots). Skipped when not configured (local). */
    async backup() {
        if (!this.env.BACKUP_BUCKET)
            return { skipped: 'BACKUP_BUCKET not set' };
        const { args, password } = dumpArgs(this.env.DATABASE_URL);
        const key = `db/${new Date().toISOString().slice(0, 10).replace(/-/g, '/')}/edtech-${Date.now()}.sql.gz`;
        const dump = (0, node_child_process_1.spawn)(this.env.MYSQLDUMP_PATH, args, { env: { ...process.env, MYSQL_PWD: password }, stdio: ['ignore', 'pipe', 'pipe'] });
        let stderr = '';
        dump.stderr.on('data', (c) => (stderr = (stderr + c).slice(-2000)));
        const exited = new Promise((resolve, reject) => dump.on('error', reject).on('close', resolve));
        const s3 = new client_s3_1.S3Client({ region: this.env.S3_REGION, endpoint: this.env.S3_ENDPOINT, forcePathStyle: this.env.S3_FORCE_PATH_STYLE });
        await new lib_storage_1.Upload({ client: s3, params: { Bucket: this.env.BACKUP_BUCKET, Key: key, Body: dump.stdout.pipe((0, node_zlib_1.createGzip)()), ContentType: 'application/gzip' } }).done();
        const code = await exited;
        if (code !== 0)
            throw new Error(`mysqldump exited ${code}: ${stderr.replace(password, '***')}`);
        const info = { at: new Date().toISOString(), bucket: this.env.BACKUP_BUCKET, key };
        await this.redis.client.set('ops:last-backup', JSON.stringify(info)).catch(() => undefined);
        return info;
    }
    // ---- W3-24 jobs ----
    async jobs() {
        const queues = [];
        const failed = [];
        for (const name of queues_1.QUEUES) {
            const q = this.queues.get(name);
            queues.push({ name, counts: await q.getJobCounts('waiting', 'active', 'delayed', 'failed', 'completed', 'paused') });
            for (const j of await q.getFailed(0, 19))
                failed.push({ queue: name, id: j.id, name: j.name, failedReason: j.failedReason, attemptsMade: j.attemptsMade, finishedOn: j.finishedOn ? new Date(j.finishedOn) : null });
        }
        const [pending, oldest, failedOutbox, lastBackup, ledger] = await Promise.all([
            this.prisma.db.outboxEvent.count({ where: { status: 'PENDING' } }),
            this.prisma.db.outboxEvent.findFirst({ where: { status: 'PENDING' }, orderBy: { id: 'asc' }, select: { createdAt: true } }),
            this.prisma.db.outboxEvent.count({ where: { status: 'FAILED' } }),
            this.redis.client.get('ops:last-backup').catch(() => null),
            this.redis.client.get('ops:ledger-check').catch(() => null),
        ]);
        return {
            queues, deadLetter: failed,
            outbox: { pending, oldestPendingAt: oldest?.createdAt ?? null, backlogSeconds: oldest ? Math.round((Date.now() - oldest.createdAt.getTime()) / 1000) : 0, failed: failedOutbox },
            lastBackup: lastBackup ? JSON.parse(lastBackup) : null, lastLedgerCheck: ledger ? JSON.parse(ledger) : null,
        };
    }
    async retry(queue, jobId) {
        if (!queues_1.QUEUES.includes(queue))
            throw new errors_1.AppError('NOT_FOUND');
        const job = await this.queues.get(queue).getJob(jobId);
        if (!job || !(await job.isFailed()))
            throw new errors_1.AppError('NOT_FOUND');
        await job.retry();
        return { queue, id: job.id, state: await job.getState() };
    }
    // ---- W3-22 settings ----
    async settings() {
        const rows = await this.prisma.db.platformSetting.findMany({ orderBy: { key: 'asc' } });
        return rows.map((r) => ({ key: r.key, value: r.value, description: r.description, editable: !!exports.SETTINGS[r.key], bounds: exports.SETTINGS[r.key] ?? null, updatedAt: r.updatedAt }));
    }
    async setSetting(ctx, key, value, reason) {
        const b = exports.SETTINGS[key];
        if (!b)
            throw new errors_1.AppError('NOT_FOUND');
        if (!(value >= b.min && value <= b.max))
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { value: 'INVALID' }, bounds: b });
        await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.platformSetting.update({ where: { key }, data: { value, updatedById: ctx.userId } }), { action: 'SETTING_CHANGED', reason });
        return (await this.settings()).find((s) => s.key === key);
    }
    // ---- W3-25 monitoring ----
    async sharing() {
        const rows = await this.prisma.db.$queryRaw `SELECT * FROM v_possible_account_sharing ORDER BY distinct_ips DESC`;
        const users = new Map((await this.prisma.db.user.findMany({ where: { id: { in: rows.map((r) => r.user_id) } }, select: { id: true, fullName: true, email: true } })).map((u) => [u.id, u]));
        return rows.map((r) => ({ user: users.get(r.user_id) ?? { id: r.user_id }, distinctIps: Number(r.distinct_ips), urlRequests: Number(r.url_requests), lastSeen: r.last_seen }));
    }
    async signIns(days = 7) {
        const since = new Date(Date.now() - days * 86400_000);
        const rows = await this.prisma.db.authEvent.groupBy({ by: ['eventType', 'emailAttempted'], where: { createdAt: { gte: since }, eventType: { in: ['LOGIN_FAILED', 'LOCKED_OUT', 'TOKEN_REUSE_DETECTED'] } }, _count: true, _max: { createdAt: true } });
        return rows.map((r) => ({ eventType: r.eventType, email: r.emailAttempted, count: r._count, lastAt: r._max.createdAt })).sort((a, b) => b.count - a.count);
    }
    async emails(days = 7) {
        const since = new Date(Date.now() - days * 86400_000);
        const [byStatus, problems] = await Promise.all([
            this.prisma.db.notificationLog.groupBy({ by: ['status'], where: { queuedAt: { gte: since } }, _count: true }),
            this.prisma.db.notificationLog.findMany({ where: { queuedAt: { gte: since }, status: { in: ['FAILED', 'BOUNCED', 'COMPLAINED', 'SUPPRESSED'] } }, orderBy: { id: 'desc' }, take: 100, select: { id: true, template: true, recipient: true, status: true, attempts: true, lastError: true, queuedAt: true } }),
        ]);
        return { byStatus: Object.fromEntries(byStatus.map((s) => [s.status, s._count])), problems: problems.map((p) => ({ ...p, id: String(p.id) })) };
    }
};
exports.OpsService = OpsService;
exports.OpsService = OpsService = OpsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_1.RedisService,
        job_registry_1.JobRegistry,
        queues_service_1.QueuesService,
        payouts_service_1.PayoutsService, Object])
], OpsService);
//# sourceMappingURL=ops.service.js.map