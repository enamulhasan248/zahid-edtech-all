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
var MediaService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaService = exports.safeFilename = exports.LIMITS = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const course_access_service_1 = require("../../common/auth/course-access.service");
const errors_1 = require("../../common/errors");
const ids_1 = require("../../common/ids");
const prisma_service_1 = require("../../infra/prisma.service");
const job_registry_1 = require("../../jobs/job-registry");
const object_storage_1 = require("../../ports/object-storage");
const video_provider_1 = require("../../ports/video-provider");
const outbox_1 = require("../notifications/outbox");
const MB = 1024 * 1024;
/** Upload limits (T-04, Spec risk "unknown video volume"). Checked at presign (S3 policy) and again at complete. */
exports.LIMITS = {
    VIDEO: { maxBytes: 2048 * MB, types: ['video/mp4', 'video/webm', 'video/quicktime'] },
    PDF: { maxBytes: 50 * MB, types: ['application/pdf'] },
    IMAGE: { maxBytes: 10 * MB, types: ['image/jpeg', 'image/png', 'image/webp'] },
    FILE: {
        maxBytes: 100 * MB,
        types: [
            'application/pdf', 'application/zip', 'text/plain', 'text/csv',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        ],
    },
};
const ORPHAN_AFTER_MS = 24 * 3600_000;
const safeFilename = (name) => name.normalize('NFKD').replace(/[^A-Za-z0-9._-]+/g, '_').replace(/^_+|_+$/g, '').slice(-100) || 'file';
exports.safeFilename = safeFilename;
/** media_assets (T-04, X-03 upload side). The API never streams bytes: browser ↔ S3 / video host directly. */
let MediaService = MediaService_1 = class MediaService {
    constructor(prisma, registry, access, storage, video) {
        this.prisma = prisma;
        this.registry = registry;
        this.access = access;
        this.storage = storage;
        this.video = video;
        this.log = new common_1.Logger(MediaService_1.name);
    }
    onModuleInit() {
        this.registry.handle('media', 'MEDIA_WEBHOOK', (j) => this.applyWebhook(j.data.payload));
        this.registry.schedule({ id: 'media.cleanup', queue: 'maintenance', pattern: '15 * * * *' }, () => this.cleanup());
    }
    /** courseId null = the caller's own file (avatar, IMAGE only), stored under users/<id>/. */
    async createUpload(ctx, d) {
        const limit = exports.LIMITS[d.kind];
        if (!limit.types.includes(d.mimeType))
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { mimeType: 'FILE_TYPE' } });
        if (d.sizeBytes > limit.maxBytes)
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { sizeBytes: 'FILE_TOO_LARGE' }, maxBytes: limit.maxBytes });
        const id = (0, ids_1.uuidv7)();
        const storageKey = `${d.courseId ? `courses/${d.courseId}` : `users/${ctx.userId}`}/${id}/${(0, exports.safeFilename)(d.filename)}`;
        const isVideo = d.kind === 'VIDEO';
        await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.mediaAsset.create({
            data: { id, courseId: d.courseId, kind: d.kind, provider: isVideo ? this.video.provider : 'S3', storageKey, bucket: this.storage.bucket, originalFilename: d.filename.slice(0, 255), mimeType: d.mimeType, sizeBytes: d.sizeBytes, createdById: ctx.userId },
        }), { action: 'MEDIA_UPLOAD_STARTED' });
        const upload = isVideo
            ? await this.video.createUpload({ storageKey, mimeType: d.mimeType, maxBytes: limit.maxBytes })
            : { kind: 's3-post', post: await this.storage.presignPost({ key: storageKey, contentType: d.mimeType, maxBytes: limit.maxBytes }) };
        return { assetId: id, upload };
    }
    /** Browser says the upload finished: the file is re-checked in storage before anything uses it. */
    async complete(ctx, id) {
        const a = await this.require(id);
        if (a.status === 'READY' || a.status === 'PROCESSING')
            return this.view(a);
        if (a.status !== 'PENDING_UPLOAD')
            throw new errors_1.AppError(a.status === 'DELETED' ? 'MEDIA_DELETED' : 'VALIDATION_FAILED', { fields: { file: 'INVALID' } });
        const head = await this.storage.head(a.storageKey);
        if (!head)
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { file: 'REQUIRED' } });
        const limit = exports.LIMITS[a.kind];
        const problem = head.contentType !== a.mimeType || !limit.types.includes(head.contentType ?? '') ? 'FILE_TYPE' : head.sizeBytes > limit.maxBytes ? 'FILE_TOO_LARGE' : null;
        if (problem) {
            await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.mediaAsset.update({ where: { id }, data: { status: 'FAILED', errorMessage: problem } }), { action: 'MEDIA_UPLOAD_REJECTED' });
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { file: problem } });
        }
        const status = a.kind === 'VIDEO' ? (await this.video.afterUpload(a.storageKey)).status : 'READY';
        const done = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.mediaAsset.update({ where: { id }, data: { status, sizeBytes: head.sizeBytes } }), { action: 'MEDIA_UPLOADED' });
        return this.view(done);
    }
    /** Provider webhook: verified here, applied by the media queue (durable via the outbox). */
    async webhook(provider, headers, rawBody, body) {
        if (provider !== 'stub' || !rawBody || !this.video.verifyWebhook(headers, rawBody.toString('utf8')))
            throw new errors_1.AppError('NOT_FOUND');
        const event = this.video.parseWebhook(body);
        const a = await this.prisma.db.mediaAsset.findFirst({ where: { storageKey: event.storageKey }, select: { id: true } });
        if (!a)
            return; // not ours (or already cleaned up): acknowledge so the provider stops retrying
        await (0, db_1.withSystem)(this.prisma.db, 'media-webhook', (tx) => (0, outbox_1.enqueue)(tx, { eventType: 'MEDIA_WEBHOOK', aggregateType: 'media', aggregateId: a.id, payload: { ...event } }));
    }
    async applyWebhook(e) {
        const a = await this.prisma.db.mediaAsset.findFirst({ where: { storageKey: e.storageKey } });
        if (!a || a.status !== 'PROCESSING')
            return 'ignored'; // repeats and late events are no-ops
        await (0, db_1.withSystem)(this.prisma.db, 'media-webhook', (tx) => tx.mediaAsset.update({ where: { id: a.id }, data: e.status === 'READY' ? { status: 'READY', durationSeconds: e.durationSeconds } : { status: 'FAILED', errorMessage: e.error?.slice(0, 1000) ?? 'transcoding failed' } }));
        return e.status;
    }
    async list(courseId) {
        const rows = await this.prisma.db.mediaAsset.findMany({
            where: { courseId, status: { not: 'DELETED' } },
            orderBy: { createdAt: 'desc' },
            include: {
                revisions: { where: { status: { in: ['DRAFT', 'PUBLISHED'] } }, select: { nodeId: true, status: true } },
                attachments: { select: { revision: { select: { nodeId: true, status: true } } } },
                thumbnailOf: { select: { id: true } },
            },
        });
        return rows.map((a) => ({
            ...this.view(a),
            usedBy: [
                ...a.revisions.map((r) => ({ nodeId: r.nodeId, as: 'MAIN', revision: r.status })),
                ...a.attachments.filter((x) => x.revision.status !== 'SUPERSEDED').map((x) => ({ nodeId: x.revision.nodeId, as: 'ATTACHMENT', revision: x.revision.status })),
                ...a.thumbnailOf.map(() => ({ nodeId: null, as: 'THUMBNAIL', revision: null })),
            ],
        }));
    }
    async remove(ctx, id) {
        const a = await this.require(id);
        if (a.status === 'DELETED')
            return;
        await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.mediaAsset.update({ where: { id }, data: { status: 'DELETED', deletedById: ctx.userId } }), { action: 'MEDIA_DELETED' }); // DB: MEDIA_IN_USE
        await this.storage.delete(a.storageKey).catch((e) => this.log.warn(`delete ${a.storageKey}: ${e}`));
    }
    /** Hourly: uploads never completed (or rejected) for 24 h are removed from storage and the DB. Safe to re-run. */
    async cleanup() {
        const old = await this.prisma.db.mediaAsset.findMany({ where: { status: { in: ['PENDING_UPLOAD', 'FAILED'] }, createdAt: { lt: new Date(Date.now() - ORPHAN_AFTER_MS) } }, take: 200 });
        let removed = 0;
        for (const a of old) {
            try {
                await this.storage.delete(a.storageKey);
                await (0, db_1.withSystem)(this.prisma.db, 'media.cleanup', (tx) => tx.mediaAsset.delete({ where: { id: a.id } }));
                removed++;
            }
            catch (e) {
                this.log.warn(`cleanup ${a.id}: ${e.message}`); // e.g. still referenced by a draft
            }
        }
        return { removed };
    }
    // ---- reads (X-03) ----
    /**
     * Signed, short-lived URL for one file of one lesson: the file must belong to that lesson's live revision (or its
     * draft, for the course's teachers), and fn_can_access_node must say OK. Every request is logged; nothing is cached.
     */
    async signedUrl(ctx, mediaId, nodeId) {
        const a = await this.prisma.db.mediaAsset.findUnique({ where: { id: mediaId } });
        const log = (granted, denyReason, urlExpiresAt) => (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.mediaAccessLog.create({ data: { userId: ctx.userId, mediaAssetId: mediaId, nodeId, courseId: a?.courseId ?? null, granted, denyReason, ip: ctx.ip, userAgent: ctx.userAgent?.slice(0, 500), urlExpiresAt } }));
        const deny = async (reason, err) => {
            if (a)
                await log(false, reason, null);
            throw err;
        };
        if (!a || a.status === 'DELETED')
            throw new errors_1.AppError('NOT_FOUND');
        const reason = await this.access.canAccessNode(ctx.userId, nodeId);
        if (reason !== 'OK')
            return deny(reason, course_access_service_1.CourseAccessService.denyError(reason));
        const isTeacher = ctx.userId ? !!(await this.access.roleOf(ctx.userId, a.courseId ?? '')) || ctx.role === 'PLATFORM_ADMIN' : false;
        const statuses = isTeacher ? ['PUBLISHED', 'DRAFT'] : ['PUBLISHED'];
        const used = await this.prisma.db.contentRevision.count({
            where: { nodeId, status: { in: statuses }, OR: [{ mediaAssetId: mediaId }, { attachments: { some: { mediaAssetId: mediaId } } }] },
        });
        if (!used)
            return deny('NOT_IN_LESSON', new errors_1.AppError('NOT_FOUND'));
        if (a.status !== 'READY')
            return deny('MEDIA_NOT_READY', new errors_1.AppError('MEDIA_NOT_READY'));
        const signed = a.kind === 'VIDEO'
            ? await this.video.playback(a.storageKey, { ip: ctx.ip }) // 2 h, bound to the video
            : await this.storage.presignGet(a.storageKey, { downloadName: a.kind === 'FILE' ? a.originalFilename : undefined }); // 5 min
        await log(true, null, signed.expiresAt);
        return { kind: a.kind, mimeType: a.mimeType, url: signed.url, expiresAt: signed.expiresAt };
    }
    /** Thumbnails / avatars only (visibility PUBLIC, images: DB CHECK). Stable link → fresh 5-minute URL. */
    async publicImage(mediaId) {
        const a = await this.prisma.db.mediaAsset.findUnique({ where: { id: mediaId } });
        if (!a || a.visibility !== 'PUBLIC' || a.status !== 'READY')
            throw new errors_1.AppError('NOT_FOUND');
        return (await this.storage.presignGet(a.storageKey)).url;
    }
    view(a) {
        return {
            id: a.id, courseId: a.courseId, kind: a.kind, provider: a.provider, originalFilename: a.originalFilename, mimeType: a.mimeType,
            sizeBytes: a.sizeBytes == null ? null : Number(a.sizeBytes), status: a.status, durationSeconds: a.durationSeconds, pageCount: a.pageCount,
            errorMessage: a.errorMessage, createdAt: a.createdAt,
        };
    }
    async require(id) {
        const a = await this.prisma.db.mediaAsset.findUnique({ where: { id } });
        if (!a)
            throw new errors_1.AppError('NOT_FOUND');
        return a;
    }
};
exports.MediaService = MediaService;
exports.MediaService = MediaService = MediaService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(object_storage_1.OBJECT_STORAGE)),
    __param(4, (0, common_1.Inject)(video_provider_1.VIDEO_PROVIDER)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        job_registry_1.JobRegistry,
        course_access_service_1.CourseAccessService, Object, Object])
], MediaService);
//# sourceMappingURL=media.service.js.map