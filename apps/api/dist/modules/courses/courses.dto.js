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
exports.UpdateCouponDto = exports.CouponDto = exports.TeacherSearchQuery = exports.AddTeacherDto = exports.DeleteCourseDto = exports.ReasonOptionalDto = exports.UpdateCourseDto = exports.CreateCourseDto = exports.SLUG = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const trim = () => (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value));
exports.SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
class CreateCourseDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { title: { required: true, type: () => String, maxLength: 255 }, language: { required: true, enum: ["en", "bn"], enum: ['en', 'bn'] }, slug: { required: false, type: () => String, description: "Generated from the title when omitted.", maxLength: 160 }, subtitle: { required: false, type: () => String, maxLength: 500 }, overview: { required: false, type: "object", additionalProperties: true, description: "Tiptap JSON document (never HTML)." } };
    }
}
exports.CreateCourseDto = CreateCourseDto;
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateCourseDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['en', 'bn']),
    __metadata("design:type", String)
], CreateCourseDto.prototype, "language", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value)),
    (0, class_validator_1.Matches)(exports.SLUG),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateCourseDto.prototype, "slug", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], CreateCourseDto.prototype, "subtitle", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateCourseDto.prototype, "overview", void 0);
class UpdateCourseDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { lockVersion: { required: true, type: () => Number, minimum: 0 }, title: { required: false, type: () => String, maxLength: 255 }, subtitle: { required: false, type: () => String, maxLength: 500 }, overview: { required: false, type: "object", additionalProperties: true }, thumbnailMediaId: { required: false, type: () => String, format: "uuid" }, slug: { required: false, type: () => String, description: "Old slug keeps redirecting (DB).", maxLength: 160 }, language: { required: false, enum: ["en", "bn"], enum: ['en', 'bn'] }, price: { required: false, type: () => Number, description: "Course admin only (CA-03). BDT; 0 = free; 1\u20139 refused (gateway minimum).", minimum: 0, maximum: 500000 } };
    }
}
exports.UpdateCourseDto = UpdateCourseDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateCourseDto.prototype, "lockVersion", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], UpdateCourseDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], UpdateCourseDto.prototype, "subtitle", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], UpdateCourseDto.prototype, "overview", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], UpdateCourseDto.prototype, "thumbnailMediaId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value)),
    (0, class_validator_1.Matches)(exports.SLUG),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], UpdateCourseDto.prototype, "slug", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['en', 'bn']),
    __metadata("design:type", String)
], UpdateCourseDto.prototype, "language", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(500000),
    __metadata("design:type", Number)
], UpdateCourseDto.prototype, "price", void 0);
class ReasonOptionalDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { reason: { required: false, type: () => String, maxLength: 500 } };
    }
}
exports.ReasonOptionalDto = ReasonOptionalDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], ReasonOptionalDto.prototype, "reason", void 0);
class DeleteCourseDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { reason: { required: true, type: () => String, maxLength: 500 } };
    }
}
exports.DeleteCourseDto = DeleteCourseDto;
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], DeleteCourseDto.prototype, "reason", void 0);
class AddTeacherDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => String, format: "uuid" } };
    }
}
exports.AddTeacherDto = AddTeacherDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AddTeacherDto.prototype, "userId", void 0);
class TeacherSearchQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return { q: { required: false, type: () => String, maxLength: 100 } };
    }
}
exports.TeacherSearchQuery = TeacherSearchQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], TeacherSearchQuery.prototype, "q", void 0);
class CouponDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { code: { required: true, type: () => String, pattern: "^[A-Z0-9_-]{3,40}$" }, discountType: { required: true, enum: ["PERCENT", "FIXED"], enum: ['PERCENT', 'FIXED'] }, discountValue: { required: true, type: () => Number, minimum: 0.01 }, maxDiscountAmount: { required: false, type: () => Number, minimum: 0.01 }, minOrderAmount: { required: false, type: () => Number, minimum: 0 }, maxRedemptions: { required: false, type: () => Number, minimum: 1 }, perUserLimit: { required: false, type: () => Number, minimum: 1 }, startsAt: { required: false, type: () => Date }, endsAt: { required: false, type: () => Date }, description: { required: false, type: () => String, maxLength: 500 } };
    }
}
exports.CouponDto = CouponDto;
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value)),
    (0, class_validator_1.Matches)(/^[A-Z0-9_-]{3,40}$/),
    __metadata("design:type", String)
], CouponDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['PERCENT', 'FIXED']),
    __metadata("design:type", String)
], CouponDto.prototype, "discountType", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], CouponDto.prototype, "discountValue", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], CouponDto.prototype, "maxDiscountAmount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CouponDto.prototype, "minOrderAmount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CouponDto.prototype, "maxRedemptions", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CouponDto.prototype, "perUserLimit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], CouponDto.prototype, "startsAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], CouponDto.prototype, "endsAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], CouponDto.prototype, "description", void 0);
class UpdateCouponDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { isActive: { required: false, type: () => Boolean }, maxRedemptions: { required: false, type: () => Number, minimum: 1 }, endsAt: { required: false, type: () => Date }, description: { required: false, type: () => String, maxLength: 500 }, discountValue: { required: false, type: () => Number, minimum: 0.01 } };
    }
}
exports.UpdateCouponDto = UpdateCouponDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateCouponDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], UpdateCouponDto.prototype, "maxRedemptions", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Date),
    (0, class_validator_1.IsDate)(),
    __metadata("design:type", Date)
], UpdateCouponDto.prototype, "endsAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], UpdateCouponDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], UpdateCouponDto.prototype, "discountValue", void 0);
//# sourceMappingURL=courses.dto.js.map