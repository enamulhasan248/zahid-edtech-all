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
exports.LearningService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const errors_1 = require("../../common/errors");
const prisma_service_1 = require("../../infra/prisma.service");
const catalog_service_1 = require("../content/catalog.service");
/** enrollments + lesson_progress (S-03, S-06; T-09 / A-04 in slice 5). */
let LearningService = class LearningService {
    constructor(prisma, catalog) {
        this.prisma = prisma;
        this.catalog = catalog;
    }
    async percents(userId, courseIds) {
        const out = new Map();
        for (const courseId of courseIds) {
            const [row] = await this.prisma.db.$queryRaw `
        SELECT fn_course_progress(${userId}, ${courseId}) AS p,
               (SELECT COUNT(*) FROM lesson_progress lp JOIN v_node_visibility v ON v.id = lp.node_id AND v.is_visible = 1
                 WHERE lp.user_id = ${userId} AND lp.course_id = ${courseId} AND lp.status = 'COMPLETED') AS done,
               (SELECT COUNT(*) FROM v_node_visibility v WHERE v.course_id = ${courseId} AND v.node_type = 'LESSON' AND v.is_visible = 1) AS total`;
            out.set(courseId, { percent: Number(row.p), done: Number(row.done), total: Number(row.total) });
        }
        return out;
    }
    /** W1-21: enrolled courses (revoked ones too, so the web can say "access ended"). */
    async myCourses(ctx) {
        const rows = await this.prisma.db.enrollment.findMany({ where: { userId: ctx.userId }, orderBy: [{ lastAccessedAt: 'desc' }, { grantedAt: 'desc' }] });
        const ids = rows.map((e) => e.courseId);
        const [summaries, pct] = await Promise.all([this.catalog.summariesOf(ids), this.percents(ctx.userId, ids)]);
        return rows.map((e) => ({
            courseId: e.courseId,
            status: e.status,
            source: e.source,
            progressPercent: pct.get(e.courseId)?.percent ?? 0,
            lessonsDone: pct.get(e.courseId)?.done ?? 0,
            lessonsTotal: pct.get(e.courseId)?.total ?? 0,
            lastNodeId: e.lastNodeId,
            lastAccessedAt: e.lastAccessedAt?.toISOString() ?? null,
            completedAt: e.completedAt?.toISOString() ?? null,
            course: summaries.get(e.courseId) ?? null,
        }));
    }
    /** W1-22: outline with my status per lesson, resume pointer and percent (fn_course_progress). */
    async courseProgress(ctx, courseId) {
        const e = await this.prisma.db.enrollment.findUnique({ where: { userId_courseId: { userId: ctx.userId, courseId } } });
        if (!e)
            throw new errors_1.AppError('NOT_FOUND');
        if (e.status !== 'ACTIVE')
            throw new errors_1.AppError('NOT_ENROLLED');
        const [tree, progress, pct] = await Promise.all([
            this.catalog.outlineOf(courseId),
            this.prisma.db.lessonProgress.findMany({ where: { userId: ctx.userId, courseId }, select: { nodeId: true, status: true, completedAt: true } }),
            this.percents(ctx.userId, [courseId]),
        ]);
        const byNode = new Map(progress.map((p) => [p.nodeId, p]));
        const decorate = (nodes) => nodes.map((n) => ({ ...n, status: byNode.get(n.id)?.status ?? null, completedAt: byNode.get(n.id)?.completedAt ?? null, children: decorate(n.children) }));
        return { courseId, percent: pct.get(courseId).percent, lessonsDone: pct.get(courseId).done, lessonsTotal: pct.get(courseId).total, lastNodeId: e.lastNodeId, completedAt: e.completedAt, tree: decorate(tree) };
    }
    /** W1-22 completion certificate (Brief Q7): derived from the enrollment; the number is the enrollment id. */
    async certificate(ctx, courseId) {
        const e = await this.prisma.db.enrollment.findUnique({
            where: { userId_courseId: { userId: ctx.userId, courseId } },
            include: { user: { select: { fullName: true } }, course: { select: { title: true, slug: true, language: true } } },
        });
        if (!e || e.status !== 'ACTIVE' || !e.completedAt)
            throw new errors_1.AppError('NOT_FOUND');
        const teachers = (await this.catalog.summariesOf([courseId])).get(courseId)?.teachers.map((t) => t.fullName) ?? [];
        return { certificateNo: e.id, studentName: e.user.fullName, courseTitle: e.course.title, courseSlug: e.course.slug, language: e.course.language, teachers, completedAt: e.completedAt };
    }
    // ---- A-04 manual access (platform admin; DB: GRANT_FORBIDDEN for anyone else) ----
    async grant(ctx, userId, courseId, reason) {
        const existing = await this.prisma.db.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } });
        if (existing?.status === 'ACTIVE')
            throw new errors_1.AppError('ALREADY_ENROLLED');
        const e = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => existing
            ? tx.enrollment.update({ where: { id: existing.id }, data: { status: 'ACTIVE', source: 'MANUAL_GRANT', grantedById: ctx.userId, grantReason: reason, orderId: null } })
            : tx.enrollment.create({ data: { userId, courseId, source: 'MANUAL_GRANT', grantedById: ctx.userId, grantReason: reason } }), { action: 'ACCESS_GRANTED', reason });
        return this.enrollmentRow(e.id);
    }
    async revoke(ctx, enrollmentId, reason) {
        const e = await this.prisma.db.enrollment.findUnique({ where: { id: enrollmentId } });
        if (!e)
            throw new errors_1.AppError('NOT_FOUND');
        if (e.status === 'ACTIVE')
            await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.enrollment.update({ where: { id: enrollmentId }, data: { status: 'REVOKED', revokedById: ctx.userId, revokeReason: reason } }), { action: 'ACCESS_REVOKED', reason });
        return this.enrollmentRow(enrollmentId);
    }
    async adminList(q) {
        const where = { courseId: q.courseId, userId: q.userId, status: q.status };
        const [rows, total] = await Promise.all([
            this.prisma.db.enrollment.findMany({ where, orderBy: { grantedAt: 'desc' }, skip: (q.page - 1) * q.pageSize, take: q.pageSize, select: { id: true } }),
            this.prisma.db.enrollment.count({ where }),
        ]);
        return { items: await Promise.all(rows.map((r) => this.enrollmentRow(r.id))), page: q.page, pageSize: q.pageSize, total };
    }
    async enrollmentRow(id) {
        const e = await this.prisma.db.enrollment.findUniqueOrThrow({ where: { id }, include: { user: { select: { id: true, fullName: true, email: true } }, course: { select: { id: true, title: true, slug: true } } } });
        return { id: e.id, user: e.user, course: e.course, status: e.status, source: e.source, orderId: e.orderId, grantReason: e.grantReason, grantedAt: e.grantedAt, revokedAt: e.revokedAt, revokeReason: e.revokeReason, completedAt: e.completedAt, lastAccessedAt: e.lastAccessedAt };
    }
    /** T-09: students of a course (names only, Brief Q20) with progress. */
    async courseStudents(courseId, q) {
        const where = { courseId, status: 'ACTIVE' };
        const [rows, total, completed] = await Promise.all([
            this.prisma.db.enrollment.findMany({ where, orderBy: { grantedAt: 'desc' }, skip: (q.page - 1) * q.pageSize, take: q.pageSize, include: { user: { select: { fullName: true } } } }),
            this.prisma.db.enrollment.count({ where }),
            this.prisma.db.enrollment.count({ where: { ...where, completedAt: { not: null } } }),
        ]);
        const items = [];
        for (const e of rows) {
            const pct = (await this.percents(e.userId, [courseId])).get(courseId);
            items.push({ studentName: e.user.fullName, progressPercent: pct.percent, lessonsDone: pct.done, lessonsTotal: pct.total, enrolledAt: e.grantedAt, completedAt: e.completedAt, lastAccessedAt: e.lastAccessedAt });
        }
        return { summary: { students: total, completed, completionRate: total ? Math.round((1000 * completed) / total) / 10 : 0 }, items, page: q.page, pageSize: q.pageSize, total };
    }
    /**
     * Progress beacon (every 15 s and on leave). Counters only grow and a completed lesson stays completed, so
     * out-of-order beacons are harmless; the DB refuses non-lessons and non-enrolled users. Also moves the resume pointer.
     */
    async saveProgress(ctx, nodeId, d) {
        const node = await this.prisma.db.contentNode.findUnique({ where: { id: nodeId }, select: { courseId: true, nodeType: true, deletedAt: true } });
        if (!node || node.deletedAt)
            throw new errors_1.AppError('NOT_FOUND');
        const userId = ctx.userId;
        const now = new Date();
        const write = () => (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const prev = await tx.lessonProgress.findUnique({ where: { userId_nodeId: { userId, nodeId } } });
            const status = prev?.status === 'COMPLETED' || d.completed ? 'COMPLETED' : 'IN_PROGRESS';
            const data = {
                status,
                positionSeconds: d.positionSeconds ?? prev?.positionSeconds,
                positionPage: d.positionPage ?? prev?.positionPage,
                timeSpentSeconds: Math.max(d.timeSpentSeconds ?? 0, prev?.timeSpentSeconds ?? 0),
                lastViewedAt: now,
            };
            // DB: PROGRESS_NODE_NOT_LESSON, NOT_ENROLLED; time spent never decreases; completion stamps the enrollment at 100 %.
            if (prev)
                await tx.lessonProgress.update({ where: { id: prev.id }, data });
            else
                await tx.lessonProgress.create({ data: { ...data, userId, nodeId, courseId: node.courseId, firstViewedAt: now } });
            await tx.enrollment.update({ where: { userId_courseId: { userId, courseId: node.courseId } }, data: { lastNodeId: nodeId, lastAccessedAt: now } });
        });
        // Two beacons racing on the first view both try to insert: the loser retries as an update.
        await write().catch((e) => {
            if (e.code !== 'P2002')
                throw e;
            return write();
        });
        const p = await this.prisma.db.lessonProgress.findUniqueOrThrow({ where: { userId_nodeId: { userId, nodeId } } });
        const pct = (await this.percents(userId, [node.courseId])).get(node.courseId);
        return { nodeId, status: p.status, positionSeconds: p.positionSeconds, positionPage: p.positionPage, timeSpentSeconds: p.timeSpentSeconds, completedAt: p.completedAt, coursePercent: pct.percent };
    }
};
exports.LearningService = LearningService;
exports.LearningService = LearningService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        catalog_service_1.CatalogService])
], LearningService);
//# sourceMappingURL=learning.service.js.map