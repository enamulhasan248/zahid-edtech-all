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
exports.AuthController = exports.REFRESH_COOKIE = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const decorators_1 = require("../../common/auth/decorators");
const errors_1 = require("../../common/errors");
const request_context_1 = require("../../common/request-context");
const env_1 = require("../../config/env");
const auth_dto_1 = require("./auth.dto");
const auth_service_1 = require("./auth.service");
exports.REFRESH_COOKIE = 'shikhi_rt';
const COOKIE_PATH = '/api/v1/auth';
const CSRF_HEADER = 'shikhi-web'; // web sends x-requested-with on /auth/refresh only (Arch §6 CSRF)
const tight = (limit) => (0, throttler_1.Throttle)({ default: { limit, ttl: 60_000 } });
/** V-05, S-01, T-01 (api-contract.md Auth). Refresh token lives only in an httpOnly cookie. */
let AuthController = class AuthController {
    constructor(auth, env) {
        this.auth = auth;
        this.env = env;
    }
    async register(ctx, dto, res) {
        return this.issue(res, await this.auth.register(ctx, dto));
    }
    verifyEmail(ctx, dto) {
        return this.auth.verifyEmail(ctx, dto.token);
    }
    async resend(ctx) {
        await this.auth.resendVerification(ctx);
    }
    async login(ctx, dto, res) {
        return this.issue(res, await this.auth.login(ctx, dto.email, dto.password));
    }
    async refresh(ctx, req, res) {
        if (req.get('x-requested-with') !== CSRF_HEADER)
            throw new errors_1.AppError('UNAUTHORIZED');
        try {
            const issued = await this.auth.refresh(ctx, req.cookies?.[exports.REFRESH_COOKIE]);
            this.issue(res, issued);
            return { accessToken: issued.tokens.accessToken };
        }
        catch (e) {
            res.clearCookie(exports.REFRESH_COOKIE, { path: COOKIE_PATH });
            throw e;
        }
    }
    async logout(ctx, req, res) {
        await this.auth.logout(ctx, req.cookies?.[exports.REFRESH_COOKIE]);
        res.clearCookie(exports.REFRESH_COOKIE, { path: COOKIE_PATH });
    }
    async forgot(ctx, dto) {
        await this.auth.forgot(ctx, dto.email);
    }
    async reset(ctx, dto) {
        await this.auth.reset(ctx, dto.token, dto.password);
    }
    async changePassword(ctx, dto, res) {
        return this.issue(res, await this.auth.changePassword(ctx, dto.currentPassword, dto.newPassword));
    }
    issue(res, issued) {
        res.cookie(exports.REFRESH_COOKIE, issued.refresh.token, {
            httpOnly: true,
            secure: true, // browsers accept Secure cookies on http://localhost too
            sameSite: 'lax',
            path: COOKIE_PATH,
            expires: issued.refresh.expiresAt,
        });
        return issued.tokens;
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, decorators_1.Public)(),
    tight(5),
    (0, common_1.Post)('register'),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, auth_dto_1.RegisterDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    (0, decorators_1.Public)(),
    tight(20),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('verify-email'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, auth_dto_1.TokenDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "verifyEmail", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    tight(3),
    (0, common_1.HttpCode)(204),
    (0, common_1.Post)('resend-verification'),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, request_context_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "resend", null);
__decorate([
    (0, decorators_1.Public)(),
    tight(10),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('login'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, auth_dto_1.LoginDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, decorators_1.Public)(),
    tight(30),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('refresh'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, decorators_1.Public)(),
    (0, common_1.HttpCode)(204),
    (0, common_1.Post)('logout'),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, decorators_1.Public)(),
    tight(5),
    (0, common_1.HttpCode)(204),
    (0, common_1.Post)('forgot'),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, auth_dto_1.EmailDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "forgot", null);
__decorate([
    (0, decorators_1.Public)(),
    tight(10),
    (0, common_1.HttpCode)(204),
    (0, common_1.Post)('reset'),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, auth_dto_1.ResetDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "reset", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    tight(10),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('change-password'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, auth_dto_1.ChangePasswordDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "changePassword", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('auth'),
    (0, common_1.Controller)('auth'),
    __param(1, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [auth_service_1.AuthService, Object])
], AuthController);
//# sourceMappingURL=auth.controller.js.map