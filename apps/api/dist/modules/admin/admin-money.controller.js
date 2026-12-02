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
exports.AdminMoneyController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const pagination_1 = require("../../common/pagination");
const request_context_1 = require("../../common/request-context");
const commerce_dto_1 = require("../commerce/commerce.dto");
const commerce_service_1 = require("../commerce/commerce.service");
const courses_dto_1 = require("../courses/courses.dto");
const courses_service_1 = require("../courses/courses.service");
const payments_service_1 = require("../payments/payments.service");
const admin_dto_1 = require("./admin.dto");
class AdminOrderQuery extends commerce_dto_1.OrderListQuery {
}
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], AdminOrderQuery.prototype, "q", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AdminOrderQuery.prototype, "courseId", void 0);
class PaymentTabQuery extends pagination_1.PageQuery {
    constructor() {
        super(...arguments);
        this.tab = 'review';
    }
}
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['review', 'duplicates', 'stuck', 'failed']),
    __metadata("design:type", String)
], PaymentTabQuery.prototype, "tab", void 0);
class CouponListQuery extends pagination_1.PageQuery {
}
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CouponListQuery.prototype, "courseId", void 0);
class AdminCouponDto extends courses_dto_1.CouponDto {
}
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((o) => o.courseId !== null),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", Object)
], AdminCouponDto.prototype, "courseId", void 0);
/** A-05 orders + payment review, A-06 coupons (refunds: /admin/refunds). */
let AdminMoneyController = class AdminMoneyController {
    constructor(commerce, payments, courses) {
        this.commerce = commerce;
        this.payments = payments;
        this.courses = courses;
    }
    orders(q) {
        return this.commerce.adminOrders(q);
    }
    order(id) {
        return this.commerce.adminOrder(id);
    }
    paymentsQueue(q) {
        return this.payments.adminPayments(q.tab, q.page, q.pageSize);
    }
    release(ctx, id, dto) {
        return this.payments.review(ctx, id, 'release', dto.note);
    }
    refuse(ctx, id, dto) {
        return this.payments.review(ctx, id, 'refuse', dto.note);
    }
    coupons(q) {
        return this.courses.allCoupons(q);
    }
    createCoupon(ctx, dto) {
        const { courseId, ...coupon } = dto;
        return this.courses.createAnyCoupon(ctx, courseId ?? null, coupon);
    }
    updateCoupon(ctx, id, dto) {
        return this.courses.updateCoupon(ctx, id, dto);
    }
};
exports.AdminMoneyController = AdminMoneyController;
__decorate([
    (0, common_1.Get)('orders'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [AdminOrderQuery]),
    __metadata("design:returntype", void 0)
], AdminMoneyController.prototype, "orders", null);
__decorate([
    (0, common_1.Get)('orders/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminMoneyController.prototype, "order", null);
__decorate([
    (0, common_1.Get)('payments'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PaymentTabQuery]),
    __metadata("design:returntype", void 0)
], AdminMoneyController.prototype, "paymentsQueue", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('payments/:id/release'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, admin_dto_1.NoteDto]),
    __metadata("design:returntype", void 0)
], AdminMoneyController.prototype, "release", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('payments/:id/refuse'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, admin_dto_1.NoteDto]),
    __metadata("design:returntype", void 0)
], AdminMoneyController.prototype, "refuse", null);
__decorate([
    (0, common_1.Get)('coupons'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CouponListQuery]),
    __metadata("design:returntype", void 0)
], AdminMoneyController.prototype, "coupons", null);
__decorate([
    (0, common_1.Post)('coupons'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, AdminCouponDto]),
    __metadata("design:returntype", void 0)
], AdminMoneyController.prototype, "createCoupon", null);
__decorate([
    (0, common_1.Patch)('coupons/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, courses_dto_1.UpdateCouponDto]),
    __metadata("design:returntype", void 0)
], AdminMoneyController.prototype, "updateCoupon", null);
exports.AdminMoneyController = AdminMoneyController = __decorate([
    (0, swagger_1.ApiTags)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.Roles)('PLATFORM_ADMIN'),
    (0, common_1.Controller)('admin'),
    __metadata("design:paramtypes", [commerce_service_1.CommerceService,
        payments_service_1.PaymentsService,
        courses_service_1.CoursesService])
], AdminMoneyController);
//# sourceMappingURL=admin-money.controller.js.map