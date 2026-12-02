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
exports.AnalyticsQuery = exports.UpdateAdSpendDto = exports.AdSpendDto = exports.EventsDto = exports.EventDto = exports.TouchDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class TouchDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { anonId: { required: true, type: () => String, format: "uuid" }, utmSource: { required: false, type: () => String, maxLength: 100 }, utmMedium: { required: false, type: () => String, maxLength: 100 }, utmCampaign: { required: false, type: () => String, maxLength: 150 }, utmContent: { required: false, type: () => String, maxLength: 150 }, utmTerm: { required: false, type: () => String, maxLength: 150 }, fbclid: { required: false, type: () => String, maxLength: 255 }, gclid: { required: false, type: () => String, maxLength: 255 }, ttclid: { required: false, type: () => String, maxLength: 255 }, referrer: { required: false, type: () => String, maxLength: 1000 }, landingPath: { required: true, type: () => String, maxLength: 1000, pattern: "^\\/" } };
    }
}
exports.TouchDto = TouchDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], TouchDto.prototype, "anonId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], TouchDto.prototype, "utmSource", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], TouchDto.prototype, "utmMedium", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], TouchDto.prototype, "utmCampaign", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], TouchDto.prototype, "utmContent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], TouchDto.prototype, "utmTerm", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], TouchDto.prototype, "fbclid", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], TouchDto.prototype, "gclid", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], TouchDto.prototype, "ttclid", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], TouchDto.prototype, "referrer", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    (0, class_validator_1.Matches)(/^\//),
    __metadata("design:type", String)
], TouchDto.prototype, "landingPath", void 0);
class EventDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { eventUid: { required: true, type: () => String, description: "Client-made UUID: a re-sent batch is de-duplicated.", format: "uuid" }, name: { required: true, type: () => String, enum: ['page_view', 'page_leave', 'course_view', 'lesson_view', 'checkout_start', 'search'] }, anonId: { required: true, type: () => String, format: "uuid" }, occurredAt: { required: false, type: () => String }, sessionId: { required: false, type: () => String, maxLength: 64 }, pagePath: { required: false, type: () => String, maxLength: 1000 }, courseId: { required: false, type: () => String, format: "uuid" }, nodeId: { required: false, type: () => String, format: "uuid" }, engagedMs: { required: false, type: () => Number, description: "Visible-tab milliseconds (page_leave).", minimum: 0, maximum: 86400000 }, properties: { required: false, type: "object", additionalProperties: true } };
    }
}
exports.EventDto = EventDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], EventDto.prototype, "eventUid", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['page_view', 'page_leave', 'course_view', 'lesson_view', 'checkout_start', 'search']),
    __metadata("design:type", String)
], EventDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], EventDto.prototype, "anonId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], EventDto.prototype, "occurredAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], EventDto.prototype, "sessionId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], EventDto.prototype, "pagePath", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], EventDto.prototype, "courseId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], EventDto.prototype, "nodeId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(86_400_000),
    __metadata("design:type", Number)
], EventDto.prototype, "engagedMs", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], EventDto.prototype, "properties", void 0);
class EventsDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { events: { required: true, type: () => [require("./analytics.dto").EventDto], minItems: 1, maxItems: 50 } };
    }
}
exports.EventsDto = EventsDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(50),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => EventDto),
    __metadata("design:type", Array)
], EventsDto.prototype, "events", void 0);
class AdSpendDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { spendDate: { required: true, type: () => String, pattern: "^\\d{4}-\\d{2}-\\d{2}$" }, channel: { required: true, type: () => String, enum: ['DIRECT', 'ORGANIC_SEARCH', 'FACEBOOK', 'INSTAGRAM', 'YOUTUBE', 'TIKTOK', 'LINKEDIN', 'GOOGLE_ADS', 'EMAIL', 'REFERRAL', 'OTHER'] }, campaign: { required: false, type: () => String, maxLength: 150 }, amount: { required: true, type: () => Number, minimum: 0 }, note: { required: false, type: () => String, maxLength: 500 } };
    }
}
exports.AdSpendDto = AdSpendDto;
__decorate([
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    __metadata("design:type", String)
], AdSpendDto.prototype, "spendDate", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['DIRECT', 'ORGANIC_SEARCH', 'FACEBOOK', 'INSTAGRAM', 'YOUTUBE', 'TIKTOK', 'LINKEDIN', 'GOOGLE_ADS', 'EMAIL', 'REFERRAL', 'OTHER']),
    __metadata("design:type", String)
], AdSpendDto.prototype, "channel", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], AdSpendDto.prototype, "campaign", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], AdSpendDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], AdSpendDto.prototype, "note", void 0);
class UpdateAdSpendDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { amount: { required: false, type: () => Number, minimum: 0 }, note: { required: false, type: () => String, maxLength: 500 } };
    }
}
exports.UpdateAdSpendDto = UpdateAdSpendDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateAdSpendDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], UpdateAdSpendDto.prototype, "note", void 0);
class AnalyticsQuery {
    static _OPENAPI_METADATA_FACTORY() {
        return { from: { required: false, type: () => String, description: "YYYY-MM-DD, Asia/Dhaka. Default: the last 30 days.", pattern: "^\\d{4}-\\d{2}-\\d{2}$" }, to: { required: false, type: () => String, pattern: "^\\d{4}-\\d{2}-\\d{2}$" }, courseId: { required: false, type: () => String, format: "uuid" } };
    }
}
exports.AnalyticsQuery = AnalyticsQuery;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    __metadata("design:type", String)
], AnalyticsQuery.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    __metadata("design:type", String)
], AnalyticsQuery.prototype, "to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AnalyticsQuery.prototype, "courseId", void 0);
//# sourceMappingURL=analytics.dto.js.map