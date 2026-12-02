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
exports.StudioEarningsController = exports.AdminPayoutsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const idempotency_1 = require("../../common/idempotency");
const request_context_1 = require("../../common/request-context");
const payouts_dto_1 = require("./payouts.dto");
const payouts_service_1 = require("./payouts.service");
/** A-08 (platform admin). */
let AdminPayoutsController = class AdminPayoutsController {
    constructor(payouts) {
        this.payouts = payouts;
    }
    shares(q) {
        return this.payouts.shares(q.courseId);
    }
    setShare(ctx, dto) {
        return this.payouts.setShare(ctx, dto);
    }
    balances() {
        return this.payouts.balances();
    }
    teacher(id) {
        return this.payouts.teacher(id);
    }
    record(ctx, dto) {
        return this.payouts.recordPayout(ctx, dto);
    }
    cancel(ctx, id, dto) {
        return this.payouts.cancelPayout(ctx, id, dto.reason);
    }
    adjust(ctx, dto) {
        return this.payouts.adjust(ctx, dto);
    }
    ledger(q) {
        return this.payouts.ledger(q.page, q.pageSize);
    }
};
exports.AdminPayoutsController = AdminPayoutsController;
__decorate([
    (0, common_1.Get)('revenue-shares'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [payouts_dto_1.ShareQuery]),
    __metadata("design:returntype", void 0)
], AdminPayoutsController.prototype, "shares", null);
__decorate([
    (0, common_1.Post)('revenue-shares'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, payouts_dto_1.SetShareDto]),
    __metadata("design:returntype", void 0)
], AdminPayoutsController.prototype, "setShare", null);
__decorate([
    (0, common_1.Get)('payouts'),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminPayoutsController.prototype, "balances", null);
__decorate([
    (0, common_1.Get)('payouts/teachers/:id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminPayoutsController.prototype, "teacher", null);
__decorate([
    (0, idempotency_1.Idempotent)(),
    (0, common_1.Post)('payouts'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, payouts_dto_1.PayoutDto]),
    __metadata("design:returntype", void 0)
], AdminPayoutsController.prototype, "record", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('payouts/:id/cancel'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, payouts_dto_1.CancelPayoutDto]),
    __metadata("design:returntype", void 0)
], AdminPayoutsController.prototype, "cancel", null);
__decorate([
    (0, common_1.Post)('earnings/adjustments'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, payouts_dto_1.AdjustmentDto]),
    __metadata("design:returntype", void 0)
], AdminPayoutsController.prototype, "adjust", null);
__decorate([
    (0, common_1.Get)('ledger'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [payouts_dto_1.LedgerQuery]),
    __metadata("design:returntype", void 0)
], AdminPayoutsController.prototype, "ledger", null);
exports.AdminPayoutsController = AdminPayoutsController = __decorate([
    (0, swagger_1.ApiTags)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.Roles)('PLATFORM_ADMIN'),
    (0, common_1.Controller)('admin'),
    __metadata("design:paramtypes", [payouts_service_1.PayoutsService])
], AdminPayoutsController);
/** W2-19: a teacher's own earnings. */
let StudioEarningsController = class StudioEarningsController {
    constructor(payouts) {
        this.payouts = payouts;
    }
    mine(ctx) {
        return this.payouts.myEarnings(ctx);
    }
};
exports.StudioEarningsController = StudioEarningsController;
__decorate([
    (0, decorators_1.Roles)('TEACHER', 'PLATFORM_ADMIN'),
    (0, common_1.Get)('earnings'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StudioEarningsController.prototype, "mine", null);
exports.StudioEarningsController = StudioEarningsController = __decorate([
    (0, swagger_1.ApiTags)('studio'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('studio'),
    __metadata("design:paramtypes", [payouts_service_1.PayoutsService])
], StudioEarningsController);
//# sourceMappingURL=payouts.controller.js.map