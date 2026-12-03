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
exports.UsersService = exports.normalizeEmail = void 0;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const errors_1 = require("../../common/errors");
const pagination_1 = require("../../common/pagination");
const env_1 = require("../../config/env");
const prisma_service_1 = require("../../infra/prisma.service");
const outbox_1 = require("../notifications/outbox");
const TEMP_PASSWORD_HOURS = 72; // T-01
const normalizeEmail = (email) => email.trim().toLowerCase();
exports.normalizeEmail = normalizeEmail;
/** Owns `users` (A-01, A-02, S-01). Auth reads and writes credential columns only through these methods. */
let UsersService = class UsersService {
    constructor(prisma, env) {
        this.prisma = prisma;
        this.env = env;
    }
    /** Stable public avatar URL (D-043 redirect to a short signed URL). */
    avatarUrl(mediaId) {
        return mediaId ? `${this.env.API_PUBLIC_URL}/api/v1/media/${mediaId}/public` : null;
    }
    // ---- reads ----
    findByEmail(email) {
        return this.prisma.db.user.findUnique({ where: { emailNormalized: (0, exports.normalizeEmail)(email) } });
    }
    findById(id) {
        return this.prisma.db.user.findUnique({ where: { id } });
    }
    async emailTaken(email, exceptId) {
        const u = await this.findByEmail(email);
        return !!u && u.id !== exceptId;
    }
    /** `AuthUser` as the web expects it (packages/shared types.ts), incl. course roles. */
    async authUser(id) {
        const u = await this.prisma.db.user.findUnique({
            where: { id },
            include: {
                teaching: { where: { status: 'ACTIVE', course: { deletedAt: null } }, select: { courseId: true, course: { select: { courseAdminId: true } } } },
            },
        });
        if (!u)
            throw new errors_1.AppError('NOT_FOUND');
        return {
            id: u.id,
            email: u.email,
            fullName: u.fullName,
            role: u.role,
            status: u.status,
            preferredLocale: u.preferredLocale,
            emailVerifiedAt: u.emailVerifiedAt?.toISOString() ?? null,
            mustChangePassword: u.mustChangePassword,
            tempPasswordExpiresAt: u.tempPasswordExpiresAt?.toISOString() ?? null,
            avatarUrl: this.avatarUrl(u.avatarMediaId),
            bio: u.bio,
            headline: u.headline,
            courseRoles: u.teaching.map((t) => ({ courseId: t.courseId, role: t.course.courseAdminId === u.id ? 'COURSE_ADMIN' : 'TEACHER' })),
        };
    }
    // ---- credential writes (called by auth inside its transaction) ----
    createStudent(tx, d) {
        return tx.user.create({ data: { ...d, email: d.email.trim(), role: 'STUDENT' } });
    }
    setPassword(tx, id, passwordHash, temp) {
        return tx.user.update({
            where: { id },
            data: { passwordHash, mustChangePassword: !!temp, tempPasswordExpiresAt: temp?.expiresAt ?? null, failedLoginCount: 0, lockedUntil: null },
        });
    }
    loginFailed(tx, id, failedLoginCount, lockedUntil) {
        return tx.user.update({ where: { id }, data: { failedLoginCount, lockedUntil } });
    }
    loginSucceeded(tx, id) {
        return tx.user.update({ where: { id }, data: { failedLoginCount: 0, lockedUntil: null, lastLoginAt: new Date() } });
    }
    markEmailVerified(tx, id) {
        return tx.user.update({ where: { id }, data: { emailVerifiedAt: new Date() } });
    }
    setTouches(tx, id, firstTouchId, signupTouchId) {
        return tx.user.update({ where: { id }, data: { firstTouchId, signupTouchId } });
    }
    // ---- profile (S-01) ----
    async updateMe(ctx, d) {
        const id = ctx.userId;
        if (d.email && (await this.emailTaken(d.email, id)))
            throw new errors_1.AppError('EMAIL_TAKEN');
        const before = await this.findById(id);
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const u = await tx.user.update({ where: { id }, data: { fullName: d.fullName, preferredLocale: d.preferredLocale, bio: d.bio, headline: d.headline === undefined ? undefined : d.headline || null, email: d.email?.trim(), ...(d.avatarMediaId === null && { avatarMediaId: null }) } });
            // The trigger cleared email_verified_at if the address changed: send a new link (V-05).
            if (before?.emailVerifiedAt && !u.emailVerifiedAt)
                await (0, outbox_1.enqueue)(tx, { eventType: 'EMAIL_VERIFICATION_REQUESTED', aggregateType: 'user', aggregateId: id });
        }, { action: 'PROFILE_UPDATED' });
        return this.authUser(id);
    }
    // ---- admin (A-01, A-02) ----
    async createTeacher(ctx, d, passwordHash) {
        if (await this.emailTaken(d.email))
            throw new errors_1.AppError('EMAIL_TAKEN');
        const expiresAt = new Date(Date.now() + TEMP_PASSWORD_HOURS * 3600_000);
        const u = await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const user = await tx.user.create({
                data: { email: d.email.trim(), fullName: d.fullName, preferredLocale: d.preferredLocale, bio: d.bio, headline: d.headline || null, role: 'TEACHER', passwordHash, mustChangePassword: true, tempPasswordExpiresAt: expiresAt, createdById: ctx.userId },
            });
            if (d.sendWelcome)
                await (0, outbox_1.enqueue)(tx, { eventType: 'TEACHER_CREATED', aggregateType: 'user', aggregateId: user.id, payload: { expiresInHours: TEMP_PASSWORD_HOURS } });
            return user;
        }, { action: 'TEACHER_CREATED' });
        return this.adminView(u.id);
    }
    async setStatus(ctx, id, status, reason) {
        await this.require(id);
        const action = { ACTIVE: 'USER_REACTIVATED', SUSPENDED: 'USER_SUSPENDED', DEACTIVATED: 'USER_DEACTIVATED' }[status];
        // DB: LAST_PLATFORM_ADMIN, STATUS_REASON_REQUIRED; suspension revokes every session (trigger).
        await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => tx.user.update({ where: { id }, data: { status, statusReason: status === 'ACTIVE' ? null : reason } }), { action, reason });
        return this.adminView(id);
    }
    /** Avatar: a READY image this user uploaded (no course) becomes their PUBLIC photo. */
    async setAvatar(ctx, mediaId) {
        const m = await this.prisma.db.mediaAsset.findUnique({ where: { id: mediaId } });
        if (!m || m.courseId || m.createdById !== ctx.userId || m.kind !== 'IMAGE' || m.status !== 'READY')
            throw new errors_1.AppError('NOT_FOUND');
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            await tx.mediaAsset.update({ where: { id: mediaId }, data: { visibility: 'PUBLIC' } });
            await tx.user.update({ where: { id: ctx.userId }, data: { avatarMediaId: mediaId } });
        }, { action: 'PROFILE_UPDATED' });
        return this.authUser(ctx.userId);
    }
    /** Admin reset: a new temporary password (shown once) or a reset email. */
    async adminReset(ctx, id, mode, passwordHash) {
        await this.require(id);
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            if (mode === 'temp')
                await this.setPassword(tx, id, passwordHash, { expiresAt: new Date(Date.now() + TEMP_PASSWORD_HOURS * 3600_000) });
            else
                await (0, outbox_1.enqueue)(tx, { eventType: 'PASSWORD_RESET_REQUESTED', aggregateType: 'user', aggregateId: id });
        }, { action: 'ADMIN_PASSWORD_RESET' });
    }
    async list(q) {
        const where = {
            role: q.role,
            status: q.status,
            ...(q.q && { OR: [{ emailNormalized: { contains: q.q.toLowerCase() } }, { fullName: { contains: q.q } }] }),
        };
        const [rows, total] = await Promise.all([
            this.prisma.db.user.findMany({ where, orderBy: { createdAt: 'desc' }, ...(0, pagination_1.skipTake)(q) }),
            this.prisma.db.user.count({ where }),
        ]);
        return (0, pagination_1.pageOf)(rows.map((r) => this.row(r)), total, q);
    }
    async adminView(id) {
        const u = await this.require(id);
        const [signIns, roles] = await Promise.all([
            this.prisma.db.authEvent.findMany({ where: { userId: id }, orderBy: { id: 'desc' }, take: 20, select: { eventType: true, success: true, failureReason: true, ip: true, createdAt: true } }),
            this.authUser(id).then((a) => a.courseRoles),
        ]);
        return { ...this.row(u), bio: u.bio, headline: u.headline, avatarUrl: this.avatarUrl(u.avatarMediaId), statusReason: u.statusReason, mustChangePassword: u.mustChangePassword, tempPasswordExpiresAt: u.tempPasswordExpiresAt, lockedUntil: u.lockedUntil, courseRoles: roles, recentSignIns: signIns };
    }
    row(u) {
        return { id: u.id, email: u.email, fullName: u.fullName, role: u.role, status: u.status, preferredLocale: u.preferredLocale, emailVerifiedAt: u.emailVerifiedAt, lastLoginAt: u.lastLoginAt, createdAt: u.createdAt };
    }
    async require(id) {
        const u = await this.findById(id);
        if (!u)
            throw new errors_1.AppError('NOT_FOUND');
        return u;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, Object])
], UsersService);
//# sourceMappingURL=users.service.js.map