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
exports.CommerceController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const ids_1 = require("../../common/ids");
const idempotency_1 = require("../../common/idempotency");
const request_context_1 = require("../../common/request-context");
const payments_service_1 = require("../payments/payments.service");
const commerce_dto_1 = require("./commerce.dto");
const commerce_service_1 = require("./commerce.service");
/** Checkout (S-02, S-07). Every route is the caller's own data. */
let CommerceController = class CommerceController {
    constructor(commerce, payments) {
        this.commerce = commerce;
        this.payments = payments;
    }
    async check(ctx, dto) {
        const { course: _c, ...quote } = await this.commerce.quote(ctx.userId, dto.courseId, dto.code);
        return quote;
    }
    create(ctx, dto) {
        return this.commerce.createOrder(ctx, dto);
    }
    pay(ctx, id) {
        return this.payments.pay(ctx, id);
    }
    /** Result page polls this (W1-20); the browser never reports the outcome itself (X-02). */
    order(ctx, id) {
        return this.commerce.orderView(id, ctx.userId);
    }
    mine(ctx, q) {
        return this.commerce.myOrders(ctx.userId, q);
    }
};
exports.CommerceController = CommerceController;
__decorate([
    (0, throttler_1.Throttle)({ default: { limit: 10, ttl: 60_000 } }),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('coupons/check'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, commerce_dto_1.CouponCheckDto]),
    __metadata("design:returntype", Promise)
], CommerceController.prototype, "check", null);
__decorate([
    (0, idempotency_1.Idempotent)(),
    (0, common_1.Post)('orders'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, commerce_dto_1.CreateOrderDto]),
    __metadata("design:returntype", void 0)
], CommerceController.prototype, "create", null);
__decorate([
    (0, idempotency_1.Idempotent)(),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('orders/:id/pay'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], CommerceController.prototype, "pay", null);
__decorate([
    openapi.ApiOperation({ summary: "Result page polls this (W1-20); the browser never reports the outcome itself (X-02)." }),
    (0, common_1.Get)('orders/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], CommerceController.prototype, "order", null);
__decorate([
    (0, common_1.Get)('me/orders'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, commerce_dto_1.OrderListQuery]),
    __metadata("design:returntype", void 0)
], CommerceController.prototype, "mine", null);
exports.CommerceController = CommerceController = __decorate([
    (0, swagger_1.ApiTags)('checkout'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [commerce_service_1.CommerceService,
        payments_service_1.PaymentsService])
], CommerceController);
//# sourceMappingURL=commerce.controller.js.map