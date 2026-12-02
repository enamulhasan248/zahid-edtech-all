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
var CourseAccessService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CourseAccessService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infra/prisma.service");
const errors_1 = require("../errors");
const redis_1 = require("../../infra/redis");
const TTL_SECONDS = 60; // Arch §6: role cache 60 s, cleared when course_teachers changes
const key = (courseId, userId) => `crole:${courseId}:${userId}`;
/** Course-level role lookups (course_teachers + courses.course_admin_id), cached in Redis. */
let CourseAccessService = CourseAccessService_1 = class CourseAccessService {
    constructor(prisma, redis) {
        this.prisma = prisma;
        this.redis = redis;
        this.log = new common_1.Logger(CourseAccessService_1.name);
    }
    /** Course behind a resource id, or null when it doesn't exist. */
    async courseIdOf(resource, id) {
        const db = this.prisma.db;
        const pick = (r) => r?.courseId ?? null;
        switch (resource) {
            case 'course':
                return (await db.course.findUnique({ where: { id }, select: { id: true } }))?.id ?? null;
            case 'node':
                return pick(await db.contentNode.findUnique({ where: { id }, select: { courseId: true } }));
            case 'quiz':
                return pick(await db.quiz.findUnique({ where: { id }, select: { courseId: true } }));
            case 'question': {
                const q = await db.quizQuestion.findUnique({ where: { id }, select: { quiz: { select: { courseId: true } } } });
                return q?.quiz.courseId ?? null;
            }
            case 'media':
                return pick(await db.mediaAsset.findUnique({ where: { id }, select: { courseId: true } }));
            case 'coupon':
                return pick(await db.coupon.findUnique({ where: { id }, select: { courseId: true } }));
        }
    }
    async roleOf(userId, courseId) {
        const cached = await this.redis.client.get(key(courseId, userId)).catch(() => null);
        if (cached)
            return cached === 'NONE' ? null : cached;
        const course = await this.prisma.db.course.findFirst({
            where: { id: courseId, deletedAt: null },
            select: { courseAdminId: true, teachers: { where: { userId, status: 'ACTIVE' }, select: { id: true } } },
        });
        const role = !course
            ? null
            : course.courseAdminId === userId
                ? 'COURSE_ADMIN'
                : course.teachers.length
                    ? 'TEACHER'
                    : null;
        await this.redis.client.set(key(courseId, userId), role ?? 'NONE', 'EX', TTL_SECONDS).catch((e) => this.log.warn(`role cache: ${e}`));
        return role;
    }
    /**
     * X-03 / X-04: the DB decides (fn_can_access_node). Returns 'OK' or a deny reason:
     * NODE_NOT_FOUND, NODE_NOT_VISIBLE, LOGIN_REQUIRED, NOT_ENROLLED, USER_NOT_ACTIVE.
     */
    async canAccessNode(userId, nodeId) {
        const [row] = await this.prisma.db.$queryRaw `SELECT fn_can_access_node(${userId}, ${nodeId}) AS r`;
        return row?.r ?? 'NODE_NOT_FOUND';
    }
    /** Deny reason → API error (error-codes.md: hidden = 404, paywall = 403 NOT_ENROLLED). */
    static denyError(reason) {
        if (reason === 'USER_NOT_ACTIVE')
            return new errors_1.AppError('USER_NOT_ACTIVE');
        if (reason === 'LOGIN_REQUIRED' || reason === 'NOT_ENROLLED')
            return new errors_1.AppError('NOT_ENROLLED');
        return new errors_1.AppError('NOT_FOUND');
    }
    /** Call after any course_teachers / course admin change. */
    async bust(courseId) {
        try {
            let cursor = '0';
            do {
                const [next, keys] = await this.redis.client.scan(cursor, 'MATCH', `crole:${courseId}:*`, 'COUNT', 200);
                if (keys.length)
                    await this.redis.client.del(...keys);
                cursor = next;
            } while (cursor !== '0');
        }
        catch (e) {
            this.log.warn(`role cache bust failed for ${courseId}: ${e}`); // entries still expire within 60 s
        }
    }
};
exports.CourseAccessService = CourseAccessService;
exports.CourseAccessService = CourseAccessService = CourseAccessService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_1.RedisService])
], CourseAccessService);
//# sourceMappingURL=course-access.service.js.map