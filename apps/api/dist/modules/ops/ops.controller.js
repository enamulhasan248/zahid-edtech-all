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
exports.OpsModule = exports.OpsController = exports.SettingDto = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const decorators_1 = require("../../common/auth/decorators");
const request_context_1 = require("../../common/request-context");
const payouts_module_1 = require("../payouts/payouts.module");
const ops_service_1 = require("./ops.service");
class SettingDto {
}
exports.SettingDto = SettingDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], SettingDto.prototype, "value", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], SettingDto.prototype, "reason", void 0);
/** W3-22 settings, W3-24 jobs, W3-25 monitoring (platform admin). */
let OpsController = class OpsController {
    constructor(ops) {
        this.ops = ops;
    }
    jobs() {
        return this.ops.jobs();
    }
    retry(queue, jobId) {
        return this.ops.retry(queue, jobId);
    }
    settings() {
        return this.ops.settings();
    }
    setSetting(ctx, key, dto) {
        return this.ops.setSetting(ctx, key, dto.value, dto.reason);
    }
    sharing() {
        return this.ops.sharing();
    }
    signIns() {
        return this.ops.signIns();
    }
    emails() {
        return this.ops.emails();
    }
};
exports.OpsController = OpsController;
__decorate([
    (0, common_1.Get)('jobs'),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OpsController.prototype, "jobs", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('jobs/:queue/:jobId/retry'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('queue')),
    __param(1, (0, common_1.Param)('jobId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], OpsController.prototype, "retry", null);
__decorate([
    (0, common_1.Get)('settings'),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OpsController.prototype, "settings", null);
__decorate([
    (0, common_1.Patch)('settings/:key'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('key')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, SettingDto]),
    __metadata("design:returntype", void 0)
], OpsController.prototype, "setSetting", null);
__decorate([
    (0, common_1.Get)('monitoring/sharing'),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OpsController.prototype, "sharing", null);
__decorate([
    (0, common_1.Get)('monitoring/sign-ins'),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OpsController.prototype, "signIns", null);
__decorate([
    (0, common_1.Get)('monitoring/emails'),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OpsController.prototype, "emails", null);
exports.OpsController = OpsController = __decorate([
    (0, swagger_1.ApiTags)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.Roles)('PLATFORM_ADMIN'),
    (0, common_1.Controller)('admin'),
    __metadata("design:paramtypes", [ops_service_1.OpsService])
], OpsController);
let OpsModule = class OpsModule {
};
exports.OpsModule = OpsModule;
exports.OpsModule = OpsModule = __decorate([
    (0, common_1.Module)({ imports: [payouts_module_1.PayoutsModule], controllers: [OpsController], providers: [ops_service_1.OpsService], exports: [ops_service_1.OpsService] })
], OpsModule);
//# sourceMappingURL=ops.controller.js.map