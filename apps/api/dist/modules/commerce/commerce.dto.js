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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefundListQuery = exports.CompleteRefundDto = exports.CreateRefundDto = exports.OrderListQuery = exports.CreateOrderDto = exports.CouponCheckDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const pagination_1 = require("../../common/pagination");
class CouponCheckDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { courseId: { required: true, type: () => String, format: "uuid" }, code: { required: true, type: () => String, maxLength: 40 } };
    }
}
exports.CouponCheckDto = CouponCheckDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CouponCheckDto.prototype, "courseId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(40),
    __metadata("design:type", String)
], CouponCheckDto.prototype, "code", void 0);
class CreateOrderDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { courseId: { required: true, type: () => String, format: "uuid" }, expectedPrice: { required: true, type: () => Number, description: "The price the page showed (BDT). The DB refuses a stale one (PRICE_MISMATCH) and recomputes every amount.", minimum: 0, maximum: 500000 }, couponCode: { required: false, type: () => String, maxLength: 40 } };
    }
}
exports.CreateOrderDto = CreateOrderDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "courseId", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(500000),
    __metadata("design:type", Number)
], CreateOrderDto.prototype, "expectedPrice", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(40),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "couponCode", void 0);
class OrderListQuery extends pagination_1.PageQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return { status: { required: false, type: () => String, enum: ['PENDING', 'PAID', 'CANCELLED', 'EXPIRED', 'PARTIALLY_REFUNDED', 'REFUNDED'] } };
    }
}
exports.OrderListQuery = OrderListQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['PENDING', 'PAID', 'CANCELLED', 'EXPIRED', 'PARTIALLY_REFUNDED', 'REFUNDED']),
    __metadata("design:type", String)
], OrderListQuery.prototype, "status", void 0);
class CreateRefundDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { orderId: { required: true, type: () => String, format: "uuid" }, paymentId: { required: false, type: () => String, description: "Default: the order's captured payment. Give it to refund a DUPLICATE / REJECTED payment.", format: "uuid" }, amount: { required: true, type: () => Number, minimum: 0.01 }, reason: { required: true, type: () => String, maxLength: 500 }, method: { required: true, enum: ["GATEWAY", "MANUAL"], enum: ['GATEWAY', 'MANUAL'] }, revokeAccess: { required: false, type: () => Boolean, description: "Default: true for a full refund." }, overrideWindow: { required: false, type: () => Boolean, description: "Past the 7-day window (needs overrideReason)." }, overrideReason: { required: false, type: () => String, maxLength: 500 }, externalReference: { required: false, type: () => String, description: "Manual refunds: the bKash / bank reference completes the refund at once.", maxLength: 150 } };
    }
}
exports.CreateRefundDto = CreateRefundDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateRefundDto.prototype, "orderId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateRefundDto.prototype, "paymentId", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], CreateRefundDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], CreateRefundDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['GATEWAY', 'MANUAL']),
    __metadata("design:type", String)
], CreateRefundDto.prototype, "method", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateRefundDto.prototype, "revokeAccess", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateRefundDto.prototype, "overrideWindow", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], CreateRefundDto.prototype, "overrideReason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], CreateRefundDto.prototype, "externalReference", void 0);
class CompleteRefundDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { externalReference: { required: true, type: () => String, maxLength: 150 } };
    }
}
exports.CompleteRefundDto = CompleteRefundDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], CompleteRefundDto.prototype, "externalReference", void 0);
class RefundListQuery extends pagination_1.PageQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return { status: { required: false, type: () => String, enum: ['REQUESTED', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED'] } };
    }
}
exports.RefundListQuery = RefundListQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['REQUESTED', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED']),
    __metadata("design:type", String)
], RefundListQuery.prototype, "status", void 0);
//# sourceMappingURL=commerce.dto.js.map