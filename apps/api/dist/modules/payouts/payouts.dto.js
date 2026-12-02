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
exports.LedgerQuery = exports.CancelPayoutDto = exports.AdjustmentDto = exports.PayoutDto = exports.SetShareDto = exports.ShareQuery = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const pagination_1 = require("../../common/pagination");
const trim = () => (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value));
class ShareQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return { courseId: { required: false, type: () => String, format: "uuid" } };
    }
}
exports.ShareQuery = ShareQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ShareQuery.prototype, "courseId", void 0);
class SetShareDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { courseId: { required: true, type: () => String, format: "uuid" }, teacherId: { required: true, type: () => String, format: "uuid" }, sharePercent: { required: true, type: () => Number, minimum: 0, maximum: 100 }, effectiveFrom: { required: false, type: () => Date, description: "Default: now." }, note: { required: false, type: () => String, maxLength: 500 } };
    }
}
exports.SetShareDto = SetShareDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], SetShareDto.prototype, "courseId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], SetShareDto.prototype, "teacherId", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], SetShareDto.prototype, "sharePercent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], SetShareDto.prototype, "effectiveFrom", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], SetShareDto.prototype, "note", void 0);
class PayoutDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { teacherId: { required: true, type: () => String, format: "uuid" }, amount: { required: true, type: () => Number, minimum: 0.01 }, method: { required: true, enum: ["OTHER", "CASH", "BANK_TRANSFER", "BKASH", "NAGAD", "ROCKET"], enum: ['BANK_TRANSFER', 'BKASH', 'NAGAD', 'ROCKET', 'CASH', 'OTHER'] }, reference: { required: false, type: () => String, maxLength: 150 }, paidAt: { required: false, type: () => Date }, note: { required: false, type: () => String, maxLength: 500 } };
    }
}
exports.PayoutDto = PayoutDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], PayoutDto.prototype, "teacherId", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], PayoutDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['BANK_TRANSFER', 'BKASH', 'NAGAD', 'ROCKET', 'CASH', 'OTHER']),
    __metadata("design:type", String)
], PayoutDto.prototype, "method", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], PayoutDto.prototype, "reference", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], PayoutDto.prototype, "paidAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], PayoutDto.prototype, "note", void 0);
class AdjustmentDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { teacherId: { required: true, type: () => String, format: "uuid" }, courseId: { required: true, type: () => String, format: "uuid" }, note: { required: true, type: () => String, maxLength: 500 } };
    }
}
exports.AdjustmentDto = AdjustmentDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AdjustmentDto.prototype, "teacherId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AdjustmentDto.prototype, "courseId", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.NotEquals)(0),
    (0, class_validator_1.Min)(-1_000_000),
    (0, class_validator_1.Max)(1_000_000),
    __metadata("design:type", Number)
], AdjustmentDto.prototype, "amount", void 0);
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], AdjustmentDto.prototype, "note", void 0);
class CancelPayoutDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { reason: { required: true, type: () => String, maxLength: 500 } };
    }
}
exports.CancelPayoutDto = CancelPayoutDto;
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], CancelPayoutDto.prototype, "reason", void 0);
class LedgerQuery extends pagination_1.PageQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.LedgerQuery = LedgerQuery;
//# sourceMappingURL=payouts.dto.js.map