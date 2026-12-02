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
exports.AdminUsersController = exports.MeController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const request_context_1 = require("../../common/request-context");
const password_1 = require("../auth/password");
const users_dto_1 = require("./users.dto");
const users_service_1 = require("./users.service");
/** S-01 profile. */
let MeController = class MeController {
    constructor(users) {
        this.users = users;
    }
    me(ctx) {
        return this.users.authUser(ctx.userId);
    }
    update(ctx, dto) {
        return this.users.updateMe(ctx, dto);
    }
};
exports.MeController = MeController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MeController.prototype, "me", null);
__decorate([
    (0, common_1.Patch)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, users_dto_1.UpdateMeDto]),
    __metadata("design:returntype", void 0)
], MeController.prototype, "update", null);
exports.MeController = MeController = __decorate([
    (0, swagger_1.ApiTags)('me'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('me'),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], MeController);
/** A-01, A-02 (platform admin only; others get 404). */
let AdminUsersController = class AdminUsersController {
    constructor(users) {
        this.users = users;
    }
    list(q) {
        return this.users.list(q);
    }
    get(id) {
        return this.users.adminView(id);
    }
    async createTeacher(ctx, dto) {
        const temp = (0, password_1.tempPassword)();
        const user = await this.users.createTeacher(ctx, dto, await (0, password_1.hashPassword)(temp));
        return { user, tempPassword: temp }; // shown once (W3-04), never stored or emailed
    }
    suspend(ctx, id, dto) {
        return this.users.setStatus(ctx, id, 'SUSPENDED', dto.reason);
    }
    reactivate(ctx, id, dto) {
        return this.users.setStatus(ctx, id, 'ACTIVE', dto.reason);
    }
    deactivate(ctx, id, dto) {
        return this.users.setStatus(ctx, id, 'DEACTIVATED', dto.reason);
    }
    async resetPassword(ctx, id, dto) {
        if (dto.mode === 'email') {
            await this.users.adminReset(ctx, id, 'email');
            return { mode: 'email' };
        }
        const temp = (0, password_1.tempPassword)();
        await this.users.adminReset(ctx, id, 'temp', await (0, password_1.hashPassword)(temp));
        return { mode: 'temp', tempPassword: temp };
    }
};
exports.AdminUsersController = AdminUsersController;
__decorate([
    (0, common_1.Get)('users'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [users_dto_1.UserListQuery]),
    __metadata("design:returntype", void 0)
], AdminUsersController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('users/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminUsersController.prototype, "get", null);
__decorate([
    (0, common_1.Post)('teachers'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, users_dto_1.CreateTeacherDto]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "createTeacher", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('users/:id/suspend'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, users_dto_1.ReasonDto]),
    __metadata("design:returntype", void 0)
], AdminUsersController.prototype, "suspend", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('users/:id/reactivate'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, users_dto_1.ReasonDto]),
    __metadata("design:returntype", void 0)
], AdminUsersController.prototype, "reactivate", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('users/:id/deactivate'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, users_dto_1.ReasonDto]),
    __metadata("design:returntype", void 0)
], AdminUsersController.prototype, "deactivate", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('users/:id/reset-password'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, users_dto_1.ResetPasswordDto]),
    __metadata("design:returntype", Promise)
], AdminUsersController.prototype, "resetPassword", null);
exports.AdminUsersController = AdminUsersController = __decorate([
    (0, swagger_1.ApiTags)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.Roles)('PLATFORM_ADMIN'),
    (0, common_1.Controller)('admin'),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], AdminUsersController);
//# sourceMappingURL=users.controller.js.map