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
exports.CatalogService = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const course_access_service_1 = require("../../common/auth/course-access.service");
const errors_1 = require("../../common/errors");
const pagination_1 = require("../../common/pagination");
const env_1 = require("../../config/env");
const prisma_service_1 = require("../../infra/prisma.service");
const redis_1 = require("../../infra/redis");
const course_cache_1 = require("../courses/course-cache");
const courses_service_1 = require("../courses/courses.service");
const content_service_1 = require("./content.service");
const OUTLINE_TTL_SECONDS = 600; // Arch §8: public outline in Redis for 10 min
/**
 * Public read side (V-01…V-03, #12). shortcut: reads courses / course_teachers / users directly as a read model
 * instead of through each owning service; split per module if these queries grow.
 */
let CatalogService = class CatalogService {
    constructor(prisma, redis, access, env) {
        this.prisma = prisma;
        this.redis = redis;
        this.access = access;
        this.env = env;
        // ---- helpers ----
        this.teacherInclude = {
            teachers: { where: { status: 'ACTIVE', showOnCoursePage: true }, orderBy: [{ displayOrder: 'asc' }, { addedAt: 'asc' }], include: { user: true } },
        };
        this.publishedTeaching = { teaching: { where: { status: 'ACTIVE', showOnCoursePage: true, course: { status: 'PUBLISHED', deletedAt: null } }, select: { id: true } } };
    }
    /** Stable public URL for an image; it redirects to a fresh 5-minute signed URL (cache-safe for ISR pages). */
    publicImageUrl(mediaId) {
        return mediaId ? `${this.env.API_PUBLIC_URL}/api/v1/media/${mediaId}/public` : null;
    }
    async list(q, ctx, logSearch = false) {
        const term = q.q?.trim();
        const where = {
            status: 'PUBLISHED',
            deletedAt: null,
            language: q.language,
            ...(q.price === 'free' && { price: 0 }),
            ...(q.price === 'paid' && { price: { gt: 0 } }),
            ...(q.teacherId && { teachers: { some: { userId: q.teacherId, status: 'ACTIVE' } } }),
            ...(term && { OR: [{ title: { contains: term } }, { subtitle: { contains: term } }] }),
        };
        const orderBy = q.sort === 'price_asc' ? [{ price: 'asc' }, { publishedAt: 'desc' }] : [{ publishedAt: 'desc' }];
        const [rows, total] = await Promise.all([
            this.prisma.db.course.findMany({ where, orderBy, ...(0, pagination_1.skipTake)(q), include: this.teacherInclude }),
            this.prisma.db.course.count({ where }),
        ]);
        if (logSearch && term && ctx)
            await this.logSearch(ctx, term, total);
        return (0, pagination_1.pageOf)(await this.summaries(rows), total, q);
    }
    /** V-02. Old slugs resolve (body carries the canonical slug). Unpublished: owners and enrolled students only. */
    async detail(slug, ctx) {
        const c = await this.findBySlug(slug);
        await this.assertCanSee(c, ctx);
        const [summary] = await this.summaries([c]);
        const r = await this.prisma.db.courseReview.aggregate({ where: { courseId: c.id, status: 'VISIBLE' }, _avg: { rating: true }, _count: true });
        const rating = r._count ? { average: Math.round((r._avg.rating ?? 0) * 10) / 10, count: r._count } : null;
        return { ...summary, overview: c.overview ?? null, courseAdminId: c.courseAdminId, rating };
    }
    /** V-03: titles only, visible nodes only. Cached 10 min; busted by COURSE_CHANGED / COURSE_PUBLISHED. */
    async outline(slug, ctx) {
        const c = await this.findBySlug(slug);
        await this.assertCanSee(c, ctx);
        return this.outlineOf(c.id);
    }
    async outlineOf(courseId) {
        const cached = await this.redis.client.get((0, course_cache_1.outlineKey)(courseId)).catch(() => null);
        if (cached)
            return JSON.parse(cached);
        const rows = await this.prisma.db.$queryRaw `
      SELECT n.id, n.parent_id AS parentId, n.node_type AS nodeType, n.depth, n.sort_key AS sortKey, n.title,
             n.is_free_preview AS isFreePreview, r.content_kind AS contentKind, m.duration_seconds AS durationSeconds
        FROM content_nodes n
        JOIN v_node_visibility v ON v.id = n.id AND v.is_visible = 1
        LEFT JOIN content_revisions r ON r.node_id = n.id AND r.status = 'PUBLISHED'
        LEFT JOIN media_assets m ON m.id = r.media_asset_id
       WHERE n.course_id = ${courseId}`;
        const tree = (0, content_service_1.nest)(rows.map((r) => ({ ...r, depth: Number(r.depth), isFreePreview: Boolean(Number(r.isFreePreview)), durationSeconds: r.durationSeconds == null ? null : Number(r.durationSeconds), children: [] })));
        await this.redis.client.set((0, course_cache_1.outlineKey)(courseId), JSON.stringify(tree), 'EX', OUTLINE_TTL_SECONDS).catch(() => undefined);
        return tree;
    }
    async teachers(q) {
        const where = {
            role: { in: ['TEACHER', 'PLATFORM_ADMIN'] },
            status: 'ACTIVE',
            teaching: { some: { status: 'ACTIVE', showOnCoursePage: true, course: { status: 'PUBLISHED', deletedAt: null } } },
            ...(q.q && { fullName: { contains: q.q.trim() } }),
        };
        const [rows, total] = await Promise.all([
            this.prisma.db.user.findMany({ where, orderBy: { fullName: 'asc' }, ...(0, pagination_1.skipTake)(q), include: this.publishedTeaching }),
            this.prisma.db.user.count({ where }),
        ]);
        return (0, pagination_1.pageOf)(rows.map((u) => this.profile(u)), total, q);
    }
    async teacher(id) {
        const u = await this.prisma.db.user.findFirst({ where: { id, status: 'ACTIVE', teaching: { some: { status: 'ACTIVE', showOnCoursePage: true, course: { status: 'PUBLISHED', deletedAt: null } } } }, include: this.publishedTeaching });
        if (!u)
            throw new errors_1.AppError('NOT_FOUND');
        return this.profile(u);
    }
    /** Enrolled-student summaries for /me/courses. */
    async summariesOf(courseIds) {
        const rows = await this.prisma.db.course.findMany({ where: { id: { in: courseIds } }, include: this.teacherInclude });
        return new Map((await this.summaries(rows)).map((s) => [s.id, s]));
    }
    profile(u) {
        return { id: u.id, fullName: u.fullName, avatarUrl: this.publicImageUrl(u.avatarMediaId), headline: u.headline, bio: u.bio, publishedCourseCount: u.teaching.length };
    }
    async summaries(rows) {
        if (!rows.length)
            return [];
        const ids = rows.map((r) => r.id);
        const [counts, students] = await Promise.all([this.counts(ids), this.prisma.db.enrollment.groupBy({ by: ['courseId'], where: { courseId: { in: ids }, status: 'ACTIVE' }, _count: true })]);
        const studentsBy = new Map(students.map((s) => [s.courseId, s._count]));
        return rows.map((c) => ({
            id: c.id, slug: c.slug, title: c.title, subtitle: c.subtitle, language: c.language, price: (0, courses_service_1.money)(c.price), currency: 'BDT', status: c.status,
            thumbnailUrl: this.publicImageUrl(c.thumbnailMediaId),
            teachers: c.teachers.map((t) => ({ id: t.user.id, fullName: t.user.fullName, avatarUrl: this.publicImageUrl(t.user.avatarMediaId), headline: t.user.headline })),
            counts: counts.get(c.id) ?? emptyCounts(),
            studentCount: studentsBy.get(c.id) ?? 0,
            publishedAt: c.publishedAt?.toISOString() ?? null,
        }));
    }
    /** "This course includes" counts over visible content (W1-04). */
    async counts(courseIds) {
        const rows = await this.prisma.db.$queryRaw `
      SELECT v.course_id AS courseId, v.node_type AS nodeType, r.content_kind AS contentKind, COUNT(*) AS n
        FROM v_node_visibility v
        LEFT JOIN content_revisions r ON r.node_id = v.id AND r.status = 'PUBLISHED'
       WHERE v.is_visible = 1 AND v.course_id IN (${db_1.Prisma.join(courseIds)})
       GROUP BY v.course_id, v.node_type, r.content_kind`;
        const out = new Map();
        for (const r of rows) {
            const c = out.get(r.courseId) ?? emptyCounts();
            const n = Number(r.n);
            if (r.nodeType === 'CHAPTER')
                c.chapters += n;
            if (r.nodeType === 'QUIZ')
                c.quizzes += n;
            if (r.nodeType === 'LESSON') {
                c.lessons += n;
                if (r.contentKind === 'VIDEO')
                    c.videos += n;
                if (r.contentKind === 'PDF')
                    c.pdfs += n;
                if (r.contentKind === 'IMAGE')
                    c.images += n;
                if (r.contentKind === 'FILE')
                    c.files += n;
            }
            out.set(r.courseId, c);
        }
        return out;
    }
    async findBySlug(slug) {
        const s = slug.trim().toLowerCase();
        const c = (await this.prisma.db.course.findFirst({ where: { slug: s, deletedAt: null }, include: this.teacherInclude })) ??
            (await this.prisma.db.courseSlugRedirect.findUnique({ where: { oldSlug: s }, select: { course: { include: this.teacherInclude } } }))?.course;
        if (!c || c.deletedAt)
            throw new errors_1.AppError('NOT_FOUND');
        return c;
    }
    async assertCanSee(c, ctx) {
        if (c.status === 'PUBLISHED' || ctx.role === 'PLATFORM_ADMIN')
            return;
        if (ctx.userId && ((await this.access.roleOf(ctx.userId, c.id)) || (await this.prisma.db.enrollment.count({ where: { userId: ctx.userId, courseId: c.id, status: 'ACTIVE' } }))))
            return;
        throw new errors_1.AppError('NOT_FOUND');
    }
    logSearch(ctx, term, resultCount) {
        const query = term.slice(0, 255);
        return (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.searchLog.create({ data: { query, normalizedQuery: query.toLowerCase().replace(/\s+/g, ' '), locale: ctx.locale, resultCount, userId: ctx.userId } }));
    }
};
exports.CatalogService = CatalogService;
exports.CatalogService = CatalogService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_1.RedisService,
        course_access_service_1.CourseAccessService, Object])
], CatalogService);
const emptyCounts = () => ({ chapters: 0, lessons: 0, videos: 0, pdfs: 0, images: 0, files: 0, quizzes: 0 });
//# sourceMappingURL=catalog.service.js.map