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
exports.AdminRefundsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const idempotency_1 = require("../../common/idempotency");
const request_context_1 = require("../../common/request-context");
const commerce_dto_1 = require("../commerce/commerce.dto");
const payments_service_1 = require("./payments.service");
/** A-06 refunds (platform admin). The DB enforces the paid limit, the 7-day window and the reference. */
let AdminRefundsController = class AdminRefundsController {
    constructor(payments) {
        this.payments = payments;
    }
    list(q) {
        return this.payments.listRefunds(q);
    }
    create(ctx, dto) {
        return this.payments.requestRefund(ctx, dto);
    }
    complete(ctx, id, dto) {
        return this.payments.completeManual(ctx, id, dto.externalReference);
    }
    cancel(ctx, id) {
        return this.payments.cancel(ctx, id);
    }
};
exports.AdminRefundsController = AdminRefundsController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [commerce_dto_1.RefundListQuery]),
    __metadata("design:returntype", void 0)
], AdminRefundsController.prototype, "list", null);
__decorate([
    (0, idempotency_1.Idempotent)(),
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, commerce_dto_1.CreateRefundDto]),
    __metadata("design:returntype", void 0)
], AdminRefundsController.prototype, "create", null);
__decorate([
    (0, idempotency_1.Idempotent)(),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)(':id/complete'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, commerce_dto_1.CompleteRefundDto]),
    __metadata("design:returntype", void 0)
], AdminRefundsController.prototype, "complete", null);
__decorate([
    (0, idempotency_1.Idempotent)(),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)(':id/cancel'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AdminRefundsController.prototype, "cancel", null);
exports.AdminRefundsController = AdminRefundsController = __decorate([
    (0, swagger_1.ApiTags)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.Roles)('PLATFORM_ADMIN'),
    (0, common_1.Controller)('admin/refunds'),
    __metadata("design:paramtypes", [payments_service_1.PaymentsService])
], AdminRefundsController);
//# sourceMappingURL=admin-refunds.controller.js.map