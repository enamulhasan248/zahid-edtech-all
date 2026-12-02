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
exports.CoursesService = exports.money = void 0;
exports.slugify = slugify;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const node_crypto_1 = require("node:crypto");
const course_access_service_1 = require("../../common/auth/course-access.service");
const errors_1 = require("../../common/errors");
const prisma_service_1 = require("../../infra/prisma.service");
const course_cache_1 = require("./course-cache");
const money = (d) => (d == null ? null : d.toFixed(2));
exports.money = money;
function slugify(title) {
    const base = title.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
    return base || 'course'; // Bangla titles have no Latin letters
}
const isSlugClash = (e) => {
    const x = e;
    return x.code === 'P2002' || /^SLUG_TAKEN/.test(x.meta?.driverAdapterError?.cause?.originalMessage ?? '');
};
/** T-02, CA-01…CA-03, A-03 (courses, course_teachers, slug redirects). */
let CoursesService = class CoursesService {
    constructor(prisma, access, cache) {
        this.prisma = prisma;
        this.access = access;
        this.cache = cache;
    }
    view(c, myRole) {
        return {
            id: c.id, slug: c.slug, title: c.title, subtitle: c.subtitle, overview: c.overview, language: c.language,
            price: (0, exports.money)(c.price), currency: c.currency, status: c.status, thumbnailMediaId: c.thumbnailMediaId,
            courseAdminId: c.courseAdminId, publishedAt: c.publishedAt, deletedAt: c.deletedAt, lockVersion: c.lockVersion,
            createdAt: c.createdAt, updatedAt: c.updatedAt, myRole,
        };
    }
    async myRole(ctx, courseId) {
        if (ctx.role === 'PLATFORM_ADMIN')
            return (await this.access.roleOf(ctx.userId, courseId)) ?? 'PLATFORM_ADMIN';
        return this.access.roleOf(ctx.userId, courseId);
    }
    async require(courseId) {
        const c = await this.prisma.db.course.findFirst({ where: { id: courseId, deletedAt: null } });
        if (!c)
            throw new errors_1.AppError('NOT_FOUND');
        return c;
    }
    // ---- T-02 ----
    async create(ctx, d) {
        const base = d.slug ?? slugify(d.title);
        for (let attempt = 0;; attempt++) {
            const slug = attempt === 0 ? base : `${base.slice(0, 150)}-${(0, node_crypto_1.randomBytes)(3).toString('hex')}`;
            try {
                const c = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.course.create({ data: { slug, title: d.title, subtitle: d.subtitle, overview: d.overview, language: d.language, price: 0, courseAdminId: ctx.userId, createdById: ctx.userId } }), { action: 'COURSE_CREATED' });
                return this.view(c, 'COURSE_ADMIN'); // creator = course admin (Spec decision #8; trigger adds them as teacher)
            }
            catch (e) {
                if (!isSlugClash(e))
                    throw e;
                if (d.slug || attempt >= 3)
                    throw new errors_1.AppError('SLUG_TAKEN');
            }
        }
    }
    async studioList(ctx) {
        const rows = await this.prisma.db.course.findMany({
            where: { deletedAt: null, teachers: { some: { userId: ctx.userId, status: 'ACTIVE' } } },
            orderBy: { updatedAt: 'desc' },
            include: { _count: { select: { enrollments: { where: { status: 'ACTIVE' } } } } },
        });
        return rows.map((c) => ({ ...this.view(c, c.courseAdminId === ctx.userId ? 'COURSE_ADMIN' : 'TEACHER'), students: c._count.enrollments }));
    }
    async studioDetail(ctx, courseId) {
        return this.view(await this.require(courseId), await this.myRole(ctx, courseId));
    }
    async update(ctx, courseId, d) {
        const role = await this.myRole(ctx, courseId);
        // CA-03: only the course admin sets the price; to others the field simply doesn't exist.
        if (d.price !== undefined && role === 'TEACHER')
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { price: 'NOT_ALLOWED' } });
        const course = await this.require(courseId);
        if (d.thumbnailMediaId)
            await this.requireImage(courseId, d.thumbnailMediaId);
        const { lockVersion, overview, ...rest } = d;
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const r = await tx.course.updateMany({
                where: { id: courseId, lockVersion },
                data: { ...rest, ...(overview !== undefined && { overview: overview }), lockVersion: { increment: 1 } },
            });
            if (r.count === 0)
                throw new errors_1.AppError('STALE_WRITE');
            // Thumbnails are the one kind of course file served publicly (images only, DB CHECK).
            if (d.thumbnailMediaId)
                await tx.mediaAsset.update({ where: { id: d.thumbnailMediaId }, data: { visibility: 'PUBLIC' } });
            if (course.status !== 'DRAFT')
                await this.cache.changed(tx, courseId);
        }, { action: d.price !== undefined ? 'COURSE_PRICE_CHANGED' : 'COURSE_UPDATED' }).catch((e) => {
            throw isSlugClash(e) ? new errors_1.AppError('SLUG_TAKEN') : e;
        });
        await this.cache.dropOutline(courseId);
        return this.studioDetail(ctx, courseId);
    }
    // ---- CA-02 / A-03 ----
    async setStatus(ctx, courseId, status, reason) {
        const c = await this.require(courseId);
        if (c.status === status)
            return this.view(c, await this.myRole(ctx, courseId));
        if (status === 'UNPUBLISHED' && c.status === 'DRAFT')
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { status: 'INVALID' } });
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            await tx.course.update({ where: { id: courseId }, data: { status, lockVersion: { increment: 1 } } }); // DB: COURSE_HAS_NO_PUBLISHED_LESSONS
            await this.cache.changed(tx, courseId, status === 'PUBLISHED' ? 'COURSE_PUBLISHED' : 'COURSE_CHANGED');
        }, { action: status === 'PUBLISHED' ? 'COURSE_PUBLISHED' : 'COURSE_UNPUBLISHED', reason });
        await this.cache.dropOutline(courseId);
        return this.studioDetail(ctx, courseId);
    }
    async softDelete(ctx, courseId, reason) {
        await this.require(courseId);
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            // DB: COURSE_HAS_ACTIVE_ENROLLMENTS (unpublish instead); a published course becomes UNPUBLISHED.
            await tx.course.update({ where: { id: courseId }, data: { deletedAt: new Date(), deletedById: ctx.userId, deleteReason: reason } });
            await this.cache.changed(tx, courseId);
        }, { action: 'COURSE_DELETED', reason });
        await Promise.all([this.cache.dropOutline(courseId), this.access.bust(courseId)]);
    }
    // ---- CA-01 ----
    async teachers(courseId) {
        const rows = await this.prisma.db.courseTeacher.findMany({
            where: { courseId },
            orderBy: [{ status: 'asc' }, { displayOrder: 'asc' }, { addedAt: 'asc' }],
            include: { user: { select: { id: true, fullName: true, email: true } }, course: { select: { courseAdminId: true } } },
        });
        return rows.map((t) => ({ userId: t.userId, fullName: t.user.fullName, email: t.user.email, status: t.status, isCourseAdmin: t.course.courseAdminId === t.userId, addedAt: t.addedAt, removedAt: t.removedAt }));
    }
    async addTeacher(ctx, courseId, userId) {
        await this.require(courseId);
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const existing = await tx.courseTeacher.findUnique({ where: { courseId_userId: { courseId, userId } } });
            if (existing?.status === 'ACTIVE')
                return;
            if (existing)
                await tx.courseTeacher.update({ where: { id: existing.id }, data: { status: 'ACTIVE', addedById: ctx.userId, addedAt: new Date() } });
            else
                await tx.courseTeacher.create({ data: { courseId, userId, addedById: ctx.userId } }); // DB: TEACHER_ROLE_REQUIRED
            await this.cache.changed(tx, courseId);
        }, { action: 'COURSE_TEACHER_ADDED' });
        await this.access.bust(courseId);
        return this.teachers(courseId);
    }
    async removeTeacher(ctx, courseId, userId) {
        const t = await this.prisma.db.courseTeacher.findUnique({ where: { courseId_userId: { courseId, userId } } });
        if (!t)
            throw new errors_1.AppError('NOT_FOUND');
        if (t.status === 'ACTIVE')
            await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
                await tx.courseTeacher.update({ where: { id: t.id }, data: { status: 'REMOVED', removedById: ctx.userId } }); // DB: CANNOT_REMOVE_COURSE_ADMIN
                await this.cache.changed(tx, courseId);
            }, { action: 'COURSE_TEACHER_REMOVED' });
        await this.access.bust(courseId);
        return this.teachers(courseId);
    }
    async searchTeachers(ctx, q) {
        const isCourseAdmin = ctx.role === 'PLATFORM_ADMIN' || (await this.prisma.db.course.count({ where: { courseAdminId: ctx.userId, deletedAt: null } })) > 0;
        if (!isCourseAdmin)
            throw new errors_1.AppError('NOT_FOUND');
        return this.prisma.db.user.findMany({
            where: { role: 'TEACHER', status: 'ACTIVE', ...(q && { OR: [{ fullName: { contains: q } }, { emailNormalized: { contains: q.toLowerCase() } }] }) },
            select: { id: true, fullName: true, email: true },
            orderBy: { fullName: 'asc' },
            take: 20,
        });
    }
    // ---- CA-03 coupons ----
    async coupons(courseId) {
        const rows = await this.prisma.db.coupon.findMany({ where: { courseId, deletedAt: null }, orderBy: { createdAt: 'desc' } });
        return rows.map((c) => this.couponView(c));
    }
    async createCoupon(ctx, courseId, d) {
        await this.require(courseId);
        this.checkCoupon(d);
        const c = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.coupon.create({ data: { ...d, courseId, perUserLimit: d.perUserLimit ?? 1, createdById: ctx.userId } }), // DB: COUPON_FORBIDDEN
        { action: 'COUPON_CREATED' }).catch((e) => {
            throw e.code === 'P2002' ? new errors_1.AppError('DUPLICATE', { fields: { code: 'TAKEN' } }) : e;
        });
        return this.couponView(c);
    }
    /** A-06: every coupon; platform-wide ones have no course. */
    async allCoupons(q) {
        const where = { deletedAt: null, ...(q.courseId === 'platform' ? { courseId: null } : q.courseId ? { courseId: q.courseId } : {}) };
        const [rows, total] = await Promise.all([this.prisma.db.coupon.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (q.page - 1) * q.pageSize, take: q.pageSize }), this.prisma.db.coupon.count({ where })]);
        return { items: rows.map((c) => this.couponView(c)), page: q.page, pageSize: q.pageSize, total };
    }
    /** Platform coupon (courseId null) or a coupon for any course, by a platform admin (DB: COUPON_FORBIDDEN otherwise). */
    async createAnyCoupon(ctx, courseId, d) {
        if (courseId)
            return this.createCoupon(ctx, courseId, d);
        this.checkCoupon(d);
        const c = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.coupon.create({ data: { ...d, courseId: null, perUserLimit: d.perUserLimit ?? 1, createdById: ctx.userId } }), { action: 'COUPON_CREATED' }).catch((e) => {
            throw e.code === 'P2002' ? new errors_1.AppError('DUPLICATE', { fields: { code: 'TAKEN' } }) : e;
        });
        return this.couponView(c);
    }
    async updateCoupon(ctx, couponId, d) {
        const c = await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.coupon.update({ where: { id: couponId }, data: d }), { action: 'COUPON_UPDATED' }); // DB: COUPON_IN_USE, COUPON_LIMIT_BELOW_USAGE
        return this.couponView(c);
    }
    couponView(c) {
        return {
            id: c.id, code: c.code, courseId: c.courseId, discountType: c.discountType, discountValue: (0, exports.money)(c.discountValue),
            maxDiscountAmount: (0, exports.money)(c.maxDiscountAmount), minOrderAmount: (0, exports.money)(c.minOrderAmount), maxRedemptions: c.maxRedemptions,
            perUserLimit: c.perUserLimit, activeRedemptions: c.activeRedemptions, startsAt: c.startsAt, endsAt: c.endsAt,
            isActive: c.isActive, description: c.description, createdAt: c.createdAt,
        };
    }
    checkCoupon(d) {
        if (d.discountType === 'PERCENT' && d.discountValue > 100)
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { discountValue: 'INVALID' } });
        if (d.startsAt && d.endsAt && d.endsAt <= d.startsAt)
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { endsAt: 'INVALID' } });
    }
    async requireImage(courseId, mediaId) {
        const m = await this.prisma.db.mediaAsset.findUnique({ where: { id: mediaId } });
        if (!m || m.courseId !== courseId || m.status === 'DELETED')
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { thumbnailMediaId: 'INVALID' } });
        if (m.kind !== 'IMAGE')
            throw new errors_1.AppError('MEDIA_KIND_MISMATCH');
        if (m.status !== 'READY')
            throw new errors_1.AppError('MEDIA_NOT_READY');
    }
    // ---- A-03 (platform admin) ----
    async adminList(q) {
        const where = {
            status: q.status,
            deletedAt: q.deleted ? { not: null } : null,
            ...(q.q && { OR: [{ title: { contains: q.q } }, { slug: { contains: q.q.toLowerCase() } }] }),
        };
        const [rows, total] = await Promise.all([
            this.prisma.db.course.findMany({ where, orderBy: { updatedAt: 'desc' }, skip: (q.page - 1) * q.pageSize, take: q.pageSize, include: { courseAdmin: { select: { id: true, fullName: true } }, _count: { select: { enrollments: { where: { status: 'ACTIVE' } } } } } }),
            this.prisma.db.course.count({ where }),
        ]);
        return { items: rows.map((c) => ({ ...this.view(c, 'PLATFORM_ADMIN'), courseAdmin: c.courseAdmin, students: c._count.enrollments })), page: q.page, pageSize: q.pageSize, total };
    }
    async adminDetail(courseId) {
        const c = await this.prisma.db.course.findUnique({ where: { id: courseId }, include: { courseAdmin: { select: { id: true, fullName: true, email: true } } } });
        if (!c)
            throw new errors_1.AppError('NOT_FOUND');
        return { ...this.view(c, 'PLATFORM_ADMIN'), courseAdmin: c.courseAdmin, teachers: await this.teachers(courseId) };
    }
    /** A-03: one UPDATE; the trigger (re)activates the new admin as a teacher; the old admin stays a teacher. */
    async reassignAdmin(ctx, courseId, userId, reason) {
        const c = await this.prisma.db.course.findUnique({ where: { id: courseId } });
        if (!c)
            throw new errors_1.AppError('NOT_FOUND');
        if (c.courseAdminId !== userId)
            await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.course.update({ where: { id: courseId }, data: { courseAdminId: userId, lockVersion: { increment: 1 } } }), { action: 'COURSE_ADMIN_REASSIGNED', reason }); // DB: INVALID_COURSE_ADMIN
        await this.access.bust(courseId);
        return this.adminDetail(courseId);
    }
    /** For other modules: invalidate public caches inside their transaction. */
    changed(tx, courseId) {
        return this.cache.changed(tx, courseId);
    }
    dropOutline(courseId) {
        return this.cache.dropOutline(courseId);
    }
};
exports.CoursesService = CoursesService;
exports.CoursesService = CoursesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        course_access_service_1.CourseAccessService,
        course_cache_1.CourseCache])
], CoursesService);
//# sourceMappingURL=courses.service.js.map