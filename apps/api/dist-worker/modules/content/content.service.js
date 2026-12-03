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
exports.ContentService = exports.bySortKey = void 0;
exports.nest = nest;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const course_access_service_1 = require("../../common/auth/course-access.service");
const errors_1 = require("../../common/errors");
const prisma_service_1 = require("../../infra/prisma.service");
const courses_service_1 = require("../courses/courses.service");
const quizzes_service_1 = require("../quizzes/quizzes.service");
/** Binary order, same as the ascii_bin column (fractional-indexing keys). */
const bySortKey = (a, b) => (a.sortKey < b.sortKey ? -1 : a.sortKey > b.sortKey ? 1 : 0);
exports.bySortKey = bySortKey;
function nest(flat) {
    const byId = new Map(flat.map((n) => [n.id, n]));
    const roots = [];
    for (const n of [...flat].sort(exports.bySortKey))
        (n.parentId && byId.get(n.parentId) ? byId.get(n.parentId).children : roots).push(n);
    return roots;
}
/** T-03, T-04, T-06, T-07, T-08 (content_nodes, content_revisions, attachments). */
let ContentService = class ContentService {
    constructor(prisma, courses, quizzes, access) {
        this.prisma = prisma;
        this.courses = courses;
        this.quizzes = quizzes;
        this.access = access;
    }
    async tree(courseId) {
        const rows = await this.prisma.db.contentNode.findMany({
            where: { courseId, deletedAt: null },
            include: { revisions: { where: { status: { in: ['DRAFT', 'PUBLISHED'] } }, select: { status: true } }, quiz: { select: { id: true } } },
        });
        return nest(rows.map((n) => this.studioNode(n, n.revisions.map((r) => r.status), n.quiz?.id ?? null)));
    }
    async create(ctx, d) {
        await this.courses.require(d.courseId);
        const node = await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            // DB: INVALID_TREE, PARENT_NOT_FOUND, PARENT_DELETED, NODE_COURSE_MISMATCH; duplicate sortKey among live siblings → DUPLICATE.
            const n = await tx.contentNode.create({ data: { courseId: d.courseId, parentId: d.parentId ?? null, nodeType: d.nodeType, title: d.title, sortKey: d.sortKey, createdById: ctx.userId } });
            if (d.nodeType === 'QUIZ')
                await this.quizzes.createFor(tx, n.id, d.courseId); // T-05
            return n;
        }, { action: 'NODE_CREATED' }).catch(sortKeyClash);
        return this.node(node.id);
    }
    async update(ctx, id, d) {
        const n = await this.requireNode(id);
        if (d.title !== undefined && n.nodeType === 'LESSON')
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { title: 'NOT_ALLOWED' } });
        if (d.isFreePreview !== undefined && n.nodeType !== 'LESSON')
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { isFreePreview: 'NOT_ALLOWED' } });
        const { lockVersion, ...data } = d;
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const r = await tx.contentNode.updateMany({ where: { id, lockVersion }, data: { ...data, updatedById: ctx.userId, lockVersion: { increment: 1 } } });
            if (r.count === 0)
                throw new errors_1.AppError('STALE_WRITE');
            if (n.status === 'PUBLISHED')
                await this.courses.changed(tx, n.courseId);
        }, { action: d.parentId !== undefined || d.sortKey !== undefined ? 'NODE_MOVED' : 'NODE_UPDATED' }).catch(sortKeyClash);
        await this.courses.dropOutline(n.courseId);
        return this.node(id);
    }
    async revisions(id) {
        const n = await this.requireNode(id);
        if (n.nodeType !== 'LESSON')
            throw new errors_1.AppError('REVISION_NODE_NOT_LESSON');
        const revs = await this.prisma.db.contentRevision.findMany({
            where: { nodeId: id, status: { in: ['DRAFT', 'PUBLISHED'] } },
            include: { attachments: { orderBy: { sortOrder: 'asc' }, select: { mediaAssetId: true, label: true, sortOrder: true } } },
        });
        const view = (r) => r && { id: r.id, revisionNo: r.revisionNo, status: r.status, title: r.title, contentKind: r.contentKind, body: r.body, mediaAssetId: r.mediaAssetId, estimatedMinutes: r.estimatedMinutes, lockVersion: r.lockVersion, publishedAt: r.publishedAt, updatedAt: r.updatedAt, attachments: r.attachments };
        return { draft: view(revs.find((r) => r.status === 'DRAFT')) ?? null, live: view(revs.find((r) => r.status === 'PUBLISHED')) ?? null };
    }
    /** Autosave target: the lesson's single draft (created on first save). */
    async saveDraft(ctx, id, d) {
        const n = await this.requireNode(id);
        if (n.nodeType !== 'LESSON')
            throw new errors_1.AppError('REVISION_NODE_NOT_LESSON');
        if (d.contentKind !== 'TEXT' && !d.mediaAssetId)
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { mediaAssetId: 'REQUIRED' } });
        const fields = {
            title: d.title,
            contentKind: d.contentKind,
            body: d.body === undefined ? undefined : (d.body ?? undefined),
            mediaAssetId: d.contentKind === 'TEXT' ? null : d.mediaAssetId,
            estimatedMinutes: d.estimatedMinutes,
            updatedById: ctx.userId,
        };
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const draft = await tx.contentRevision.findFirst({ where: { nodeId: id, status: 'DRAFT' } });
            let revisionId;
            if (draft) {
                if (d.lockVersion === undefined)
                    throw new errors_1.AppError('VALIDATION_FAILED', { fields: { lockVersion: 'REQUIRED' } });
                const r = await tx.contentRevision.updateMany({ where: { id: draft.id, lockVersion: d.lockVersion }, data: { ...fields, lockVersion: { increment: 1 } } });
                if (r.count === 0)
                    throw new errors_1.AppError('STALE_WRITE');
                revisionId = draft.id;
            }
            else {
                // DB: MEDIA_KIND_MISMATCH, MEDIA_FROM_OTHER_COURSE, NODE_DELETED
                revisionId = (await tx.contentRevision.create({ data: { ...fields, nodeId: id, courseId: n.courseId, createdById: ctx.userId } })).id;
            }
            if (d.attachments) {
                await tx.contentRevisionAttachment.deleteMany({ where: { revisionId } });
                if (d.attachments.length)
                    await tx.contentRevisionAttachment.createMany({ data: d.attachments.map((a, i) => ({ revisionId, mediaAssetId: a.mediaAssetId, label: a.label, sortOrder: i })) });
            }
        }, { action: 'DRAFT_SAVED' });
        return (await this.revisions(id)).draft;
    }
    async publish(ctx, id) {
        const n = await this.requireNode(id);
        if (n.nodeType === 'QUIZ')
            await this.quizzes.assertPublishable(id); // friendly details; the DB re-checks
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const hasDraft = n.nodeType === 'LESSON' && (await tx.contentRevision.count({ where: { nodeId: id, status: 'DRAFT' } })) > 0;
            // Lessons go live through the procedure (draft → live, old live → history); an unpublished lesson without a new
            // draft is re-shown as it was (DB: LESSON_NOT_PUBLISHABLE when it never had a live revision).
            if (hasDraft)
                await tx.$executeRaw `CALL sp_publish_lesson(${id}, ${ctx.userId})`;
            else if (n.status !== 'PUBLISHED' || n.nodeType === 'LESSON')
                await tx.contentNode.update({ where: { id }, data: { status: 'PUBLISHED', updatedById: ctx.userId, lockVersion: { increment: 1 } } });
            await this.courses.changed(tx, n.courseId);
        }, { action: n.nodeType === 'LESSON' ? 'LESSON_PUBLISHED' : 'NODE_PUBLISHED' });
        await this.courses.dropOutline(n.courseId);
        return this.node(id);
    }
    async unpublish(ctx, id) {
        const n = await this.requireNode(id);
        if (n.status !== 'PUBLISHED')
            return this.node(id);
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            await tx.contentNode.update({ where: { id }, data: { status: 'UNPUBLISHED', updatedById: ctx.userId, lockVersion: { increment: 1 } } });
            await this.courses.changed(tx, n.courseId);
        }, { action: 'NODE_UNPUBLISHED' });
        await this.courses.dropOutline(n.courseId);
        return this.node(id);
    }
    /** T-07: the whole live subtree in one batch (sp_soft_delete_node); a platform admin restores it. */
    async softDelete(ctx, id) {
        const n = await this.requireNode(id, true);
        const result = await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            await tx.$executeRaw `CALL sp_soft_delete_node(${id}, ${ctx.userId})`; // DB: NODE_ALREADY_DELETED
            const after = await tx.contentNode.findUniqueOrThrow({ where: { id }, select: { deleteBatchId: true } });
            const count = await tx.contentNode.count({ where: { deleteBatchId: after.deleteBatchId } });
            await this.courses.changed(tx, n.courseId);
            return { deleteBatchId: after.deleteBatchId, count };
        }, { action: 'NODE_DELETED' });
        await this.courses.dropOutline(n.courseId);
        return result;
    }
    /** W2-13: delete batches of a course (root of each batch + how many nodes it holds). */
    async deleted(courseId) {
        const rows = await this.prisma.db.contentNode.findMany({
            where: { courseId, deletedAt: { not: null } },
            select: { id: true, parentId: true, nodeType: true, title: true, deletedAt: true, deletedById: true, deleteBatchId: true },
            orderBy: { deletedAt: 'desc' },
        });
        const batchOf = new Map(rows.map((r) => [r.id, r.deleteBatchId]));
        const roots = rows.filter((r) => !r.parentId || batchOf.get(r.parentId) !== r.deleteBatchId);
        const [requests, deleters] = await Promise.all([
            this.prisma.db.nodeRestoreRequest.findMany({ where: { nodeId: { in: roots.map((r) => r.id) } }, orderBy: { createdAt: 'desc' }, include: { requestedBy: { select: { fullName: true } } } }),
            this.prisma.db.user.findMany({ where: { id: { in: roots.map((r) => r.deletedById).filter((x) => !!x) } }, select: { id: true, fullName: true } }),
        ]);
        const nameOf = new Map(deleters.map((u) => [u.id, u.fullName]));
        return roots.map((r) => {
            const req = requests.find((x) => x.nodeId === r.id);
            return {
                ...r,
                deletedByName: r.deletedById ? (nameOf.get(r.deletedById) ?? null) : null,
                count: rows.filter((x) => x.deleteBatchId === r.deleteBatchId).length,
                restoreRequest: req
                    ? { id: req.id, status: req.status, reason: req.reason, requestedBy: req.requestedBy.fullName, createdAt: req.createdAt, resolutionNote: req.resolutionNote, resolvedAt: req.resolvedAt }
                    : null,
            };
        });
    }
    /** Brief Q13: a course teacher asks the platform admin to restore a deleted batch (one open request per batch). */
    async requestRestore(ctx, id, reason) {
        const n = await this.requireNode(id, true);
        if (!n.deletedAt)
            throw new errors_1.AppError('NODE_NOT_DELETED');
        const parent = n.parentId ? await this.prisma.db.contentNode.findUnique({ where: { id: n.parentId }, select: { deleteBatchId: true } }) : null;
        if (parent && parent.deleteBatchId === n.deleteBatchId)
            throw new errors_1.AppError('NOT_BATCH_ROOT');
        if (await this.prisma.db.nodeRestoreRequest.count({ where: { nodeId: id, status: 'REQUESTED' } }))
            throw new errors_1.AppError('DUPLICATE');
        return (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.nodeRestoreRequest.create({ data: { nodeId: id, courseId: n.courseId, requestedById: ctx.userId, reason: reason?.trim() || null } }), { action: 'RESTORE_REQUESTED' });
    }
    /** The admin turns a request down (the batch stays deleted). */
    async declineRestore(ctx, requestId, note) {
        const r = await this.prisma.db.nodeRestoreRequest.findUnique({ where: { id: requestId } });
        if (!r)
            throw new errors_1.AppError('NOT_FOUND');
        if (r.status !== 'REQUESTED')
            throw new errors_1.AppError('DUPLICATE');
        return (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.nodeRestoreRequest.update({ where: { id: requestId }, data: { status: 'DECLINED', resolvedById: ctx.userId, resolvedAt: new Date(), resolutionNote: note } }), { action: 'RESTORE_DECLINED', reason: note });
    }
    /** A-03 / T-07 restore (admin route): the exact batch via sp_restore_node. */
    async restore(ctx, id, reason) {
        const n = await this.prisma.db.contentNode.findUnique({ where: { id } });
        if (!n)
            throw new errors_1.AppError('NOT_FOUND');
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            await tx.$executeRaw `CALL sp_restore_node(${id}, ${ctx.userId})`; // DB: NODE_NOT_DELETED, NOT_BATCH_ROOT, PARENT_DELETED; SORT_KEY_CONFLICT → move the live sibling first (deleted nodes are frozen)
            await tx.nodeRestoreRequest.updateMany({ where: { nodeId: id, status: 'REQUESTED' }, data: { status: 'RESTORED', resolvedById: ctx.userId, resolvedAt: new Date(), resolutionNote: reason } });
            await this.courses.changed(tx, n.courseId);
        }, { action: 'NODE_RESTORED', reason });
        await this.courses.dropOutline(n.courseId);
        return this.node(id);
    }
    // ---- learner side (S-03, S-04, V-04) ----
    /** One lesson or quiz as a student sees it: live revision only, access decided by fn_can_access_node. */
    async learnerView(ctx, id, outlineOf) {
        const reason = await this.access.canAccessNode(ctx.userId, id);
        if (reason !== 'OK')
            throw course_access_service_1.CourseAccessService.denyError(reason);
        const n = await this.prisma.db.contentNode.findUniqueOrThrow({
            where: { id },
            include: {
                revisions: { where: { status: 'PUBLISHED' }, include: { attachments: { orderBy: { sortOrder: 'asc' }, include: { mediaAsset: { select: { kind: true, originalFilename: true, mimeType: true, sizeBytes: true } } } } } },
                quiz: { select: { id: true } },
            },
        });
        if (n.nodeType !== 'LESSON' && n.nodeType !== 'QUIZ')
            throw new errors_1.AppError('NOT_FOUND');
        const r = n.revisions[0];
        // prev / next in reading order over the visible outline (lessons and quizzes only).
        const flat = [];
        const walk = (nodes) => {
            for (const x of nodes) {
                if (x.nodeType === 'LESSON' || x.nodeType === 'QUIZ')
                    flat.push(x.id);
                walk(x.children);
            }
        };
        walk(await outlineOf(n.courseId));
        const i = flat.indexOf(id);
        return {
            node: { id: n.id, courseId: n.courseId, parentId: n.parentId, nodeType: n.nodeType, title: n.title, isFreePreview: n.isFreePreview, quizId: n.quiz?.id ?? null },
            revision: r
                ? {
                    contentKind: r.contentKind, title: r.title, body: r.body, mediaAssetId: r.mediaAssetId, estimatedMinutes: r.estimatedMinutes, publishedAt: r.publishedAt,
                    attachments: r.attachments.map((a) => ({ mediaAssetId: a.mediaAssetId, label: a.label, kind: a.mediaAsset.kind, filename: a.mediaAsset.originalFilename, mimeType: a.mediaAsset.mimeType, sizeBytes: a.mediaAsset.sizeBytes == null ? null : Number(a.mediaAsset.sizeBytes) })),
                }
                : null,
            prevId: i > 0 ? flat[i - 1] : null,
            nextId: i >= 0 && i < flat.length - 1 ? flat[i + 1] : null,
        };
    }
    // ---- helpers ----
    async node(id) {
        const n = await this.prisma.db.contentNode.findUniqueOrThrow({
            where: { id },
            include: { revisions: { where: { status: { in: ['DRAFT', 'PUBLISHED'] } }, select: { status: true } }, quiz: { select: { id: true } } },
        });
        return this.studioNode(n, n.revisions.map((r) => r.status), n.quiz?.id ?? null);
    }
    studioNode(n, revStatuses, quizId) {
        return {
            id: n.id, parentId: n.parentId, nodeType: n.nodeType, depth: n.depth, sortKey: n.sortKey, title: n.title, status: n.status,
            isFreePreview: n.isFreePreview, lockVersion: n.lockVersion, hasDraft: revStatuses.includes('DRAFT'), hasLive: revStatuses.includes('PUBLISHED'), quizId, children: [],
        };
    }
    async requireNode(id, allowDeleted = false) {
        const n = await this.prisma.db.contentNode.findUnique({ where: { id } });
        if (!n)
            throw new errors_1.AppError('NOT_FOUND');
        if (n.deletedAt && !allowDeleted)
            throw new errors_1.AppError('NODE_DELETED');
        return n;
    }
};
exports.ContentService = ContentService;
exports.ContentService = ContentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        courses_service_1.CoursesService,
        quizzes_service_1.QuizzesService,
        course_access_service_1.CourseAccessService])
], ContentService);
/** Two live siblings can't share a sortKey (unique index) → the SORT_KEY_CONFLICT code the web knows. */
function sortKeyClash(e) {
    if (e.code === 'P2002')
        throw new errors_1.AppError('SORT_KEY_CONFLICT');
    throw e;
}
//# sourceMappingURL=content.service.js.map