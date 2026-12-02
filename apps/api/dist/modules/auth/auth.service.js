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
exports.AuthService = exports.TOKEN_TTL_MS = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const db_1 = require("@shikhi/db");
const node_crypto_1 = require("node:crypto");
const errors_1 = require("../../common/errors");
const env_1 = require("../../config/env");
const prisma_service_1 = require("../../infra/prisma.service");
const analytics_service_1 = require("../analytics/analytics.service");
const outbox_1 = require("../notifications/outbox");
const settings_service_1 = require("../settings/settings.service");
const users_service_1 = require("../users/users.service");
const password_1 = require("./password");
const tokens_1 = require("./tokens");
exports.TOKEN_TTL_MS = { EMAIL_VERIFY: 24 * 3600_000, PASSWORD_RESET: 3600_000 };
/** V-05, S-01, T-01: sessions, passwords, verification and reset (Arch §6 Authentication). */
let AuthService = class AuthService {
    constructor(prisma, users, settings, analytics, jwt, env) {
        this.prisma = prisma;
        this.users = users;
        this.settings = settings;
        this.analytics = analytics;
        this.jwt = jwt;
        this.env = env;
    }
    // ---------------------------------------------------------------- register / verify
    async register(ctx, d) {
        this.checkPassword(d.password, d.email);
        if (await this.users.emailTaken(d.email))
            throw new errors_1.AppError('EMAIL_TAKEN');
        const passwordHash = await (0, password_1.hashPassword)(d.password);
        const user = await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const u = await this.users.createStudent(tx, { email: d.email, fullName: d.fullName, passwordHash, preferredLocale: d.preferredLocale }).catch((e) => {
                throw e.code === 'P2002' ? new errors_1.AppError('EMAIL_TAKEN') : e;
            });
            if (d.anonId) {
                const t = await this.analytics.linkTouches(tx, d.anonId, u.id); // X-06
                if (t.first)
                    await this.users.setTouches(tx, u.id, t.first, t.last);
            }
            await this.event(tx, ctx, 'SIGNUP', { userId: u.id, success: true });
            await (0, outbox_1.enqueue)(tx, { eventType: 'USER_REGISTERED', aggregateType: 'user', aggregateId: u.id });
            return u;
        }, { action: 'USER_REGISTERED' });
        return this.startSession(ctx, user.id, 'LOGIN_SUCCESS');
    }
    async verifyEmail(ctx, token) {
        await (0, db_1.withAudit)(this.prisma.db, ctx, async (tx) => {
            const t = await this.consume(tx, token, 'EMAIL_VERIFY');
            const u = await tx.user.findUniqueOrThrow({ where: { id: t.userId } });
            if (u.emailNormalized !== t.target.toLowerCase())
                throw new errors_1.AppError('TOKEN_EXPIRED'); // address changed since
            if (!u.emailVerifiedAt)
                await this.users.markEmailVerified(tx, u.id);
            await this.event(tx, ctx, 'EMAIL_VERIFIED', { userId: u.id, success: true });
        }, { action: 'EMAIL_VERIFIED' });
        return { verified: true };
    }
    async resendVerification(ctx) {
        const u = await this.users.findById(ctx.userId);
        if (!u || u.emailVerifiedAt)
            return;
        await (0, db_1.withAudit)(this.prisma.db, ctx, (tx) => (0, outbox_1.enqueue)(tx, { eventType: 'EMAIL_VERIFICATION_REQUESTED', aggregateType: 'user', aggregateId: u.id }));
    }
    // ---------------------------------------------------------------- login / refresh / logout
    async login(ctx, email, password) {
        const u = await this.users.findByEmail(email);
        if (!u) {
            await (0, password_1.burnVerify)(password);
            await this.write(ctx, (tx) => this.event(tx, ctx, 'LOGIN_FAILED', { email, success: false, reason: 'UNKNOWN_EMAIL' }));
            throw new errors_1.AppError('INVALID_CREDENTIALS');
        }
        if (u.lockedUntil && u.lockedUntil > new Date()) {
            await this.write(ctx, (tx) => this.event(tx, ctx, 'LOGIN_FAILED', { userId: u.id, email, success: false, reason: 'LOCKED' }));
            throw new errors_1.AppError('ACCOUNT_LOCKED', { lockedUntil: u.lockedUntil.toISOString() });
        }
        if (!(await (0, password_1.verifyPassword)(u.passwordHash, password))) {
            const max = await this.settings.number('max_login_failures', 5);
            const minutes = await this.settings.number('lockout_minutes', 15);
            const count = u.failedLoginCount + 1;
            const lockedUntil = count >= max ? new Date(Date.now() + minutes * 60_000) : null;
            await this.write(ctx, async (tx) => {
                await this.users.loginFailed(tx, u.id, lockedUntil ? 0 : count, lockedUntil);
                await this.event(tx, ctx, lockedUntil ? 'LOCKED_OUT' : 'LOGIN_FAILED', { userId: u.id, email, success: false, reason: 'BAD_PASSWORD' });
            });
            if (lockedUntil)
                throw new errors_1.AppError('ACCOUNT_LOCKED', { lockedUntil: lockedUntil.toISOString() });
            throw new errors_1.AppError('INVALID_CREDENTIALS');
        }
        // Only after a correct password, so these never confirm that an account exists.
        if (u.status !== 'ACTIVE') {
            await this.write(ctx, (tx) => this.event(tx, ctx, 'LOGIN_FAILED', { userId: u.id, email, success: false, reason: u.status }));
            throw new errors_1.AppError('ACCOUNT_SUSPENDED');
        }
        if (u.mustChangePassword && u.tempPasswordExpiresAt && u.tempPasswordExpiresAt < new Date()) {
            await this.write(ctx, (tx) => this.event(tx, ctx, 'LOGIN_FAILED', { userId: u.id, email, success: false, reason: 'TEMP_PASSWORD_EXPIRED' }));
            throw new errors_1.AppError('TEMP_PASSWORD_EXPIRED');
        }
        return this.startSession(ctx, u.id, 'LOGIN_SUCCESS', (tx) => this.users.loginSucceeded(tx, u.id));
    }
    /** Rotation in one family; a rotated token presented again (outside the grace window) revokes the family. */
    async refresh(ctx, token) {
        if (!token)
            throw new errors_1.AppError('SESSION_REVOKED');
        const s = await this.prisma.db.authSession.findUnique({ where: { tokenHash: (0, tokens_1.sha256)(token) }, include: { user: true } });
        if (!s)
            throw new errors_1.AppError('SESSION_REVOKED');
        const now = new Date();
        if (s.revokedAt) {
            const benignRace = s.revokeReason === 'ROTATED' && now.getTime() - s.revokedAt.getTime() < this.env.REFRESH_REUSE_GRACE_MS;
            if (!benignRace) {
                if (s.revokeReason === 'ROTATED')
                    await this.write({ ...ctx, userId: s.userId }, async (tx) => {
                        await tx.authSession.updateMany({ where: { familyId: s.familyId, revokedAt: null }, data: { revokedAt: now, revokeReason: 'REUSE_DETECTED' } });
                        await this.event(tx, ctx, 'TOKEN_REUSE_DETECTED', { userId: s.userId, success: false, sessionId: s.id });
                    });
                throw new errors_1.AppError('SESSION_REVOKED');
            }
        }
        if (s.expiresAt <= now)
            throw new errors_1.AppError('SESSION_EXPIRED');
        if (s.user.status !== 'ACTIVE')
            throw new errors_1.AppError('SESSION_REVOKED');
        return this.startSession({ ...ctx, userId: s.userId, role: s.user.role }, s.userId, 'TOKEN_REFRESHED', async (tx) => {
            if (!s.revokedAt)
                await tx.authSession.update({ where: { id: s.id }, data: { revokedAt: now, revokeReason: 'ROTATED', lastUsedAt: now } });
        }, { familyId: s.familyId, rotatedFromId: s.id });
    }
    async logout(ctx, token) {
        if (!token)
            return;
        const s = await this.prisma.db.authSession.findUnique({ where: { tokenHash: (0, tokens_1.sha256)(token) } });
        if (!s || s.revokedAt)
            return;
        await this.write({ ...ctx, userId: s.userId }, async (tx) => {
            await tx.authSession.update({ where: { id: s.id }, data: { revokedAt: new Date(), revokeReason: 'LOGOUT' } });
            await this.event(tx, ctx, 'LOGOUT', { userId: s.userId, success: true, sessionId: s.id });
        });
    }
    // ---------------------------------------------------------------- passwords
    async forgot(ctx, email) {
        const u = await this.users.findByEmail(email);
        await this.write(ctx, async (tx) => {
            await this.event(tx, ctx, 'PASSWORD_RESET_REQUESTED', { userId: u?.id, email, success: !!u });
            if (u && u.status === 'ACTIVE')
                await (0, outbox_1.enqueue)(tx, { eventType: 'PASSWORD_RESET_REQUESTED', aggregateType: 'user', aggregateId: u.id });
        });
    }
    async reset(ctx, token, password) {
        const t = await this.prisma.db.verificationToken.findUnique({ where: { tokenHash: (0, tokens_1.sha256)(token) }, include: { user: true } });
        this.checkPassword(password, t?.user.email);
        const passwordHash = await (0, password_1.hashPassword)(password);
        await (0, db_1.withAudit)(this.prisma.db, { ...ctx, userId: t?.userId ?? null }, async (tx) => {
            const v = await this.consume(tx, token, 'PASSWORD_RESET');
            await this.users.setPassword(tx, v.userId, passwordHash); // DB revokes sessions + other reset links
            await this.event(tx, ctx, 'PASSWORD_RESET_COMPLETED', { userId: v.userId, success: true });
        }, { action: 'PASSWORD_RESET' });
    }
    async changePassword(ctx, current, next) {
        const u = await this.users.findById(ctx.userId);
        if (!u || !(await (0, password_1.verifyPassword)(u.passwordHash, current)))
            throw new errors_1.AppError('INVALID_CREDENTIALS');
        this.checkPassword(next, u.email, 'newPassword');
        if (current === next)
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { newPassword: 'INVALID' } });
        const passwordHash = await (0, password_1.hashPassword)(next);
        // The password update revokes every session (trigger); the new one is created after it.
        return this.startSession(ctx, u.id, 'PASSWORD_CHANGED', (tx) => this.users.setPassword(tx, u.id, passwordHash));
    }
    // ---------------------------------------------------------------- tokens for emails (worker)
    /** New single-use link token; any live one for the same purpose is invalidated first (DB: one live token). */
    issueToken(userId, purpose, target) {
        const token = (0, tokens_1.randomToken)();
        return (0, db_1.withSystem)(this.prisma.db, `email-${purpose.toLowerCase()}`, async (tx) => {
            await tx.verificationToken.updateMany({ where: { userId, purpose, consumedAt: null, invalidatedAt: null }, data: { invalidatedAt: new Date() } });
            await tx.verificationToken.create({ data: { userId, purpose, channel: 'EMAIL', target, tokenHash: (0, tokens_1.sha256)(token), expiresAt: new Date(Date.now() + exports.TOKEN_TTL_MS[purpose]) } });
            return token;
        });
    }
    // ---------------------------------------------------------------- helpers
    checkPassword(pw, email, field = 'password') {
        const problem = (0, password_1.passwordProblem)(pw, email);
        if (problem)
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { [field]: problem } });
    }
    async consume(tx, token, purpose) {
        const t = await tx.verificationToken.findUnique({ where: { tokenHash: (0, tokens_1.sha256)(token) } });
        // Unknown links read as expired (W1-10); the DB re-checks expiry, use and lock on update.
        if (!t || t.purpose !== purpose)
            throw new errors_1.AppError('TOKEN_EXPIRED');
        if (t.consumedAt || t.invalidatedAt)
            throw new errors_1.AppError('TOKEN_ALREADY_USED');
        if (t.expiresAt <= new Date())
            throw new errors_1.AppError('TOKEN_EXPIRED');
        await tx.verificationToken.update({ where: { id: t.id }, data: { consumedAt: new Date() } });
        return t;
    }
    async startSession(ctx, userId, eventType, before, family) {
        const token = (0, tokens_1.randomToken)();
        const expiresAt = new Date(Date.now() + this.env.REFRESH_TTL_DAYS * 86400_000);
        const session = await this.write({ ...ctx, userId }, async (tx) => {
            await before?.(tx);
            const s = await tx.authSession.create({
                data: { userId, familyId: family?.familyId ?? (0, node_crypto_1.randomUUID)(), rotatedFromId: family?.rotatedFromId, tokenHash: (0, tokens_1.sha256)(token), ip: ctx.ip, userAgent: ctx.userAgent, expiresAt },
            });
            await this.event(tx, ctx, eventType, { userId, success: true, sessionId: s.id });
            return s;
        });
        const user = await this.users.authUser(userId);
        const accessToken = await this.jwt.signAsync({ sub: user.id, role: user.role, sid: session.id });
        return { tokens: { accessToken, user }, refresh: { token, expiresAt } };
    }
    write(ctx, fn) {
        return (0, db_1.withAudit)(this.prisma.db, ctx, fn);
    }
    event(tx, ctx, eventType, e) {
        return tx.authEvent.create({
            data: { eventType, userId: e.userId, emailAttempted: e.email?.slice(0, 254), success: e.success, failureReason: e.reason, sessionId: e.sessionId, ip: ctx.ip, userAgent: ctx.userAgent?.slice(0, 500) },
        });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        users_service_1.UsersService,
        settings_service_1.SettingsService,
        analytics_service_1.AnalyticsService,
        jwt_1.JwtService, Object])
], AuthService);
//# sourceMappingURL=auth.service.js.map