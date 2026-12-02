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
exports.PeriodQuery = exports.NoteDto = exports.AdminReasonDto = exports.EnrollmentQuery = exports.GrantDto = exports.DeletedQuery = exports.ReassignAdminDto = exports.AdminCourseQuery = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const pagination_1 = require("../../common/pagination");
const trim = () => (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value));
class AdminCourseQuery extends pagination_1.PageQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return { status: { required: false, enum: ["DRAFT", "PUBLISHED", "UNPUBLISHED"], enum: ['DRAFT', 'PUBLISHED', 'UNPUBLISHED'] }, deleted: { required: false, type: () => Boolean, description: "true = soft-deleted courses only." }, q: { required: false, type: () => String, maxLength: 100 } };
    }
}
exports.AdminCourseQuery = AdminCourseQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['DRAFT', 'PUBLISHED', 'UNPUBLISHED']),
    __metadata("design:type", String)
], AdminCourseQuery.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], AdminCourseQuery.prototype, "deleted", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], AdminCourseQuery.prototype, "q", void 0);
class ReassignAdminDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => String, format: "uuid" }, reason: { required: true, type: () => String, maxLength: 500 } };
    }
}
exports.ReassignAdminDto = ReassignAdminDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ReassignAdminDto.prototype, "userId", void 0);
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], ReassignAdminDto.prototype, "reason", void 0);
class DeletedQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return { courseId: { required: false, type: () => String, format: "uuid" } };
    }
}
exports.DeletedQuery = DeletedQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], DeletedQuery.prototype, "courseId", void 0);
class GrantDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => String, format: "uuid" }, courseId: { required: true, type: () => String, format: "uuid" }, reason: { required: true, type: () => String, maxLength: 500 } };
    }
}
exports.GrantDto = GrantDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], GrantDto.prototype, "userId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], GrantDto.prototype, "courseId", void 0);
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], GrantDto.prototype, "reason", void 0);
class EnrollmentQuery extends pagination_1.PageQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return { courseId: { required: false, type: () => String, format: "uuid" }, userId: { required: false, type: () => String, format: "uuid" }, status: { required: false, enum: ["ACTIVE", "REVOKED"], enum: ['ACTIVE', 'REVOKED'] } };
    }
}
exports.EnrollmentQuery = EnrollmentQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], EnrollmentQuery.prototype, "courseId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], EnrollmentQuery.prototype, "userId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['ACTIVE', 'REVOKED']),
    __metadata("design:type", String)
], EnrollmentQuery.prototype, "status", void 0);
class AdminReasonDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { reason: { required: true, type: () => String, maxLength: 500 } };
    }
}
exports.AdminReasonDto = AdminReasonDto;
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], AdminReasonDto.prototype, "reason", void 0);
class NoteDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { note: { required: true, type: () => String, maxLength: 1000 } };
    }
}
exports.NoteDto = NoteDto;
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], NoteDto.prototype, "note", void 0);
class PeriodQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return { from: { required: false, type: () => String, description: "YYYY-MM-DD (Asia/Dhaka days). Default: the last 30 days." }, to: { required: false, type: () => String }, courseId: { required: false, type: () => String, format: "uuid" } };
    }
}
exports.PeriodQuery = PeriodQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => String),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PeriodQuery.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => String),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PeriodQuery.prototype, "to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], PeriodQuery.prototype, "courseId", void 0);
//# sourceMappingURL=admin.dto.js.map