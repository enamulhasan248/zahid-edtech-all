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
exports.RestoreRequestDto = exports.RestoreDto = exports.DraftDto = exports.AttachmentDto = exports.UpdateNodeDto = exports.CreateNodeDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const ids_1 = require("../../common/ids");
const trim = () => (0, class_transformer_1.Transform)(({ value }) => (typeof value === 'string' ? value.trim() : value));
class CreateNodeDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { courseId: { required: true, type: () => String, format: "uuid" }, parentId: { required: false, type: () => String, nullable: true, description: "null for a chapter at the root.", format: "uuid" }, nodeType: { required: true, enum: ["CHAPTER", "SECTION", "SUBSECTION", "LESSON", "QUIZ"], enum: ['CHAPTER', 'SECTION', 'SUBSECTION', 'LESSON', 'QUIZ'] }, title: { required: true, type: () => String, maxLength: 255 }, sortKey: { required: true, type: () => String, description: "fractional-indexing key between its neighbours." } };
    }
}
exports.CreateNodeDto = CreateNodeDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateNodeDto.prototype, "courseId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", Object)
], CreateNodeDto.prototype, "parentId", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['CHAPTER', 'SECTION', 'SUBSECTION', 'LESSON', 'QUIZ']),
    __metadata("design:type", String)
], CreateNodeDto.prototype, "nodeType", void 0);
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateNodeDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.Matches)(ids_1.SORT_KEY),
    __metadata("design:type", String)
], CreateNodeDto.prototype, "sortKey", void 0);
class UpdateNodeDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { lockVersion: { required: true, type: () => Number, minimum: 0 }, title: { required: false, type: () => String, description: "Not for lessons: a lesson's title comes from its revision at publish.", maxLength: 255 }, parentId: { required: false, type: () => String, nullable: true, description: "Move: new parent (null = root, chapters only).", format: "uuid" }, sortKey: { required: false, type: () => String }, isFreePreview: { required: false, type: () => Boolean, description: "T-08, lessons only." } };
    }
}
exports.UpdateNodeDto = UpdateNodeDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateNodeDto.prototype, "lockVersion", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], UpdateNodeDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", Object)
], UpdateNodeDto.prototype, "parentId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(ids_1.SORT_KEY),
    __metadata("design:type", String)
], UpdateNodeDto.prototype, "sortKey", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateNodeDto.prototype, "isFreePreview", void 0);
class AttachmentDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { mediaAssetId: { required: true, type: () => String, format: "uuid" }, label: { required: false, type: () => String, maxLength: 255 } };
    }
}
exports.AttachmentDto = AttachmentDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AttachmentDto.prototype, "mediaAssetId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], AttachmentDto.prototype, "label", void 0);
class DraftDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { lockVersion: { required: false, type: () => Number, description: "Required when a draft already exists (409 STALE_WRITE on a mismatch).", minimum: 0 }, title: { required: true, type: () => String, maxLength: 255 }, contentKind: { required: true, enum: ["TEXT", "PDF", "VIDEO", "IMAGE", "FILE"], enum: ['TEXT', 'PDF', 'VIDEO', 'IMAGE', 'FILE'] }, body: { required: false, type: "object", additionalProperties: true, nullable: true, description: "Tiptap JSON (text body or the caption of a media lesson)." }, mediaAssetId: { required: false, type: () => String, nullable: true, format: "uuid" }, estimatedMinutes: { required: false, type: () => Number, nullable: true, minimum: 0, maximum: 10000 }, attachments: { required: false, type: () => [require("./content.dto").AttachmentDto], maxItems: 20 } };
    }
}
exports.DraftDto = DraftDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DraftDto.prototype, "lockVersion", void 0);
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], DraftDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['TEXT', 'PDF', 'VIDEO', 'IMAGE', 'FILE']),
    __metadata("design:type", String)
], DraftDto.prototype, "contentKind", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], DraftDto.prototype, "body", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", Object)
], DraftDto.prototype, "mediaAssetId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Object)
], DraftDto.prototype, "estimatedMinutes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(20),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AttachmentDto),
    __metadata("design:type", Array)
], DraftDto.prototype, "attachments", void 0);
class RestoreDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { reason: { required: true, type: () => String, maxLength: 500 } };
    }
}
exports.RestoreDto = RestoreDto;
__decorate([
    trim(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], RestoreDto.prototype, "reason", void 0);
class RestoreRequestDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { reason: { required: false, type: () => String, maxLength: 500 } };
    }
}
exports.RestoreRequestDto = RestoreRequestDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], RestoreRequestDto.prototype, "reason", void 0);
//# sourceMappingURL=content.dto.js.map