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
exports.AvatarUploadDto = exports.UserListQuery = exports.ResetPasswordDto = exports.ReasonDto = exports.CreateTeacherDto = exports.UpdateMeDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const pagination_1 = require("../../common/pagination");
const trim = () => (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value));
class UpdateMeDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { fullName: { required: false, type: () => String, maxLength: 150 }, preferredLocale: { required: false, enum: ["en", "bn"], enum: ['en', 'bn'] }, bio: { required: false, type: () => String, maxLength: 5000 }, headline: { required: false, type: () => String, description: "Teacher one-liner (Brief Q2).", maxLength: 160 }, avatarMediaId: { required: false, description: "null removes the photo; set a photo with POST /me/avatar + complete.", enum: [null] }, email: { required: false, type: () => String, description: "Changing it clears verification and sends a new link (V-05).", maxLength: 254, format: "email" } };
    }
}
exports.UpdateMeDto = UpdateMeDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], UpdateMeDto.prototype, "fullName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['en', 'bn']),
    __metadata("design:type", String)
], UpdateMeDto.prototype, "preferredLocale", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", String)
], UpdateMeDto.prototype, "bio", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], UpdateMeDto.prototype, "headline", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)([null]),
    __metadata("design:type", void 0)
], UpdateMeDto.prototype, "avatarMediaId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(254),
    __metadata("design:type", String)
], UpdateMeDto.prototype, "email", void 0);
class CreateTeacherDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { email: { required: true, type: () => String, maxLength: 254, format: "email" }, fullName: { required: true, type: () => String, maxLength: 150 }, preferredLocale: { required: true, enum: ["en", "bn"], enum: ['en', 'bn'] }, bio: { required: false, type: () => String, maxLength: 5000 }, headline: { required: false, type: () => String, maxLength: 160 }, sendWelcome: { required: true, type: () => Boolean } };
    }
}
exports.CreateTeacherDto = CreateTeacherDto;
__decorate([
    trim(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(254),
    __metadata("design:type", String)
], CreateTeacherDto.prototype, "email", void 0);
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], CreateTeacherDto.prototype, "fullName", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['en', 'bn']),
    __metadata("design:type", String)
], CreateTeacherDto.prototype, "preferredLocale", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", String)
], CreateTeacherDto.prototype, "bio", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateTeacherDto.prototype, "headline", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTeacherDto.prototype, "sendWelcome", void 0);
class ReasonDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { reason: { required: true, type: () => String, maxLength: 500 } };
    }
}
exports.ReasonDto = ReasonDto;
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], ReasonDto.prototype, "reason", void 0);
class ResetPasswordDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { mode: { required: true, enum: ["email", "temp"], enum: ['email', 'temp'] } };
    }
}
exports.ResetPasswordDto = ResetPasswordDto;
__decorate([
    (0, class_validator_1.IsIn)(['email', 'temp']),
    __metadata("design:type", String)
], ResetPasswordDto.prototype, "mode", void 0);
class UserListQuery extends pagination_1.PageQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return { role: { required: false, enum: ["STUDENT", "TEACHER", "PLATFORM_ADMIN"], enum: ['STUDENT', 'TEACHER', 'PLATFORM_ADMIN'] }, status: { required: false, enum: ["ACTIVE", "SUSPENDED", "DEACTIVATED"], enum: ['ACTIVE', 'SUSPENDED', 'DEACTIVATED'] }, q: { required: false, type: () => String, maxLength: 100 } };
    }
}
exports.UserListQuery = UserListQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['STUDENT', 'TEACHER', 'PLATFORM_ADMIN']),
    __metadata("design:type", String)
], UserListQuery.prototype, "role", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['ACTIVE', 'SUSPENDED', 'DEACTIVATED']),
    __metadata("design:type", String)
], UserListQuery.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], UserListQuery.prototype, "q", void 0);
class AvatarUploadDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { filename: { required: true, type: () => String, maxLength: 255 }, mimeType: { required: true, type: () => String, maxLength: 127 }, sizeBytes: { required: true, type: () => Number, minimum: 1 } };
    }
}
exports.AvatarUploadDto = AvatarUploadDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], AvatarUploadDto.prototype, "filename", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(127),
    __metadata("design:type", String)
], AvatarUploadDto.prototype, "mimeType", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], AvatarUploadDto.prototype, "sizeBytes", void 0);
//# sourceMappingURL=users.dto.js.map