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
exports.QuestionDto = exports.OptionDto = exports.QuizSettingsDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const ids_1 = require("../../common/ids");
class QuizSettingsDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { lockVersion: { required: true, type: () => Number, minimum: 0 }, passPercent: { required: false, type: () => Number, minimum: 0, maximum: 100 }, shuffleQuestions: { required: false, type: () => Boolean }, shuffleOptions: { required: false, type: () => Boolean }, showCorrectAnswers: { required: false, type: () => Boolean }, timeLimitSeconds: { required: false, type: () => Number, nullable: true, minimum: 30, maximum: 86400 }, maxAttempts: { required: false, type: () => Number, nullable: true, description: "null = unlimited. Quizzes never block progress (S-05).", minimum: 1, maximum: 100 } };
    }
}
exports.QuizSettingsDto = QuizSettingsDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], QuizSettingsDto.prototype, "lockVersion", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], QuizSettingsDto.prototype, "passPercent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], QuizSettingsDto.prototype, "shuffleQuestions", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], QuizSettingsDto.prototype, "shuffleOptions", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], QuizSettingsDto.prototype, "showCorrectAnswers", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(30),
    (0, class_validator_1.Max)(86400),
    __metadata("design:type", Object)
], QuizSettingsDto.prototype, "timeLimitSeconds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Object)
], QuizSettingsDto.prototype, "maxAttempts", void 0);
class OptionDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: false, type: () => String, description: "Existing option to keep; omitted = new option. Options left out of an update are retired (soft delete).", format: "uuid" }, label: { required: true, type: () => String, maxLength: 1000 }, isCorrect: { required: true, type: () => Boolean }, sortKey: { required: true, type: () => String } };
    }
}
exports.OptionDto = OptionDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], OptionDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], OptionDto.prototype, "label", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], OptionDto.prototype, "isCorrect", void 0);
__decorate([
    (0, class_validator_1.Matches)(ids_1.SORT_KEY),
    __metadata("design:type", String)
], OptionDto.prototype, "sortKey", void 0);
class QuestionDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { questionType: { required: true, enum: ["SINGLE_CHOICE", "MULTIPLE_CHOICE", "TRUE_FALSE"], enum: ['SINGLE_CHOICE', 'MULTIPLE_CHOICE', 'TRUE_FALSE'] }, prompt: { required: true, type: "object", additionalProperties: true, description: "Tiptap JSON." }, explanation: { required: false, type: "object", additionalProperties: true, nullable: true }, mediaAssetId: { required: false, type: () => String, nullable: true, format: "uuid" }, points: { required: false, type: () => Number, minimum: 0.01, maximum: 100 }, sortKey: { required: true, type: () => String }, options: { required: true, type: () => [require("./quizzes.dto").OptionDto], minItems: 2, maxItems: 10 } };
    }
}
exports.QuestionDto = QuestionDto;
__decorate([
    (0, class_validator_1.IsIn)(['SINGLE_CHOICE', 'MULTIPLE_CHOICE', 'TRUE_FALSE']),
    __metadata("design:type", String)
], QuestionDto.prototype, "questionType", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], QuestionDto.prototype, "prompt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], QuestionDto.prototype, "explanation", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", Object)
], QuestionDto.prototype, "mediaAssetId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0.01),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], QuestionDto.prototype, "points", void 0);
__decorate([
    (0, class_validator_1.Matches)(ids_1.SORT_KEY),
    __metadata("design:type", String)
], QuestionDto.prototype, "sortKey", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(2),
    (0, class_validator_1.ArrayMaxSize)(10),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => OptionDto),
    __metadata("design:type", Array)
], QuestionDto.prototype, "options", void 0);
//# sourceMappingURL=quizzes.dto.js.map