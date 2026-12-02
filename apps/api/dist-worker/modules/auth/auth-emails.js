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
exports.AuthEmails = void 0;
const common_1 = require("@nestjs/common");
const env_1 = require("../../config/env");
const job_registry_1 = require("../../jobs/job-registry");
const notifications_service_1 = require("../notifications/notifications.service");
const users_service_1 = require("../users/users.service");
const auth_service_1 = require("./auth.service");
/**
 * Email jobs for auth outbox events (X-07). The link token is created here, in the worker, so no secret is
 * ever stored in outbox_events; a retry creates a fresh link and invalidates the previous one.
 */
let AuthEmails = class AuthEmails {
    constructor(registry, auth, users, mail, env) {
        this.registry = registry;
        this.auth = auth;
        this.users = users;
        this.mail = mail;
        this.env = env;
    }
    onModuleInit() {
        const verify = (j) => this.verifyEmail(j.data);
        this.registry.handle('email', 'USER_REGISTERED', verify);
        this.registry.handle('email', 'EMAIL_VERIFICATION_REQUESTED', verify);
        this.registry.handle('email', 'PASSWORD_RESET_REQUESTED', (j) => this.passwordReset(j.data));
        this.registry.handle('email', 'TEACHER_CREATED', (j) => this.teacherWelcome(j.data));
    }
    link(locale, path, token) {
        return `${this.env.WEB_ORIGIN}/${locale}/${path}${token ? `?token=${encodeURIComponent(token)}` : ''}`;
    }
    async verifyEmail(d) {
        const u = await this.users.findById(d.aggregateId);
        const dedupeKey = `verify_email:${d.outboxId}`;
        if (!u || u.emailVerifiedAt || (await this.mail.wasSent(dedupeKey)))
            return 'skipped';
        const token = await this.auth.issueToken(u.id, 'EMAIL_VERIFY', u.emailNormalized);
        return this.mail.sendEmail({ template: 'verify_email', locale: u.preferredLocale, to: u.email, userId: u.id, dedupeKey, data: { name: u.fullName, url: this.link(u.preferredLocale, 'verify', token) } });
    }
    async passwordReset(d) {
        const u = await this.users.findById(d.aggregateId);
        const dedupeKey = `password_reset:${d.outboxId}`;
        if (!u || u.status !== 'ACTIVE' || (await this.mail.wasSent(dedupeKey)))
            return 'skipped';
        const token = await this.auth.issueToken(u.id, 'PASSWORD_RESET', u.emailNormalized);
        return this.mail.sendEmail({ template: 'password_reset', locale: u.preferredLocale, to: u.email, userId: u.id, dedupeKey, data: { name: u.fullName, url: this.link(u.preferredLocale, 'reset', token) } });
    }
    async teacherWelcome(d) {
        const u = await this.users.findById(d.aggregateId);
        if (!u)
            return 'skipped';
        return this.mail.sendEmail({
            template: 'teacher_welcome',
            locale: u.preferredLocale,
            to: u.email,
            userId: u.id,
            dedupeKey: `teacher_welcome:${u.id}`,
            data: { name: u.fullName, loginUrl: this.link(u.preferredLocale, 'login'), expiresInHours: Number(d.payload.expiresInHours ?? 72) },
        });
    }
};
exports.AuthEmails = AuthEmails;
exports.AuthEmails = AuthEmails = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [job_registry_1.JobRegistry,
        auth_service_1.AuthService,
        users_service_1.UsersService,
        notifications_service_1.NotificationsService, Object])
], AuthEmails);
//# sourceMappingURL=auth-emails.js.map