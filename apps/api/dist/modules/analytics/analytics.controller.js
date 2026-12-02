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
exports.AnalyticsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const decorators_1 = require("../../common/auth/decorators");
const request_context_1 = require("../../common/request-context");
const analytics_dto_1 = require("./analytics.dto");
const analytics_service_1 = require("./analytics.service");
let AnalyticsController = class AnalyticsController {
    constructor(analytics) {
        this.analytics = analytics;
    }
    /** #2, #3: batched page_view / page_leave / course_view events (sendBeacon). */
    events(ctx, dto) {
        return this.analytics.ingest(ctx, dto.events);
    }
    /** X-06: first-visit UTM / click ids / referrer for the anon_id cookie. */
    async touch(ctx, dto) {
        await this.analytics.recordTouch(ctx, dto);
    }
};
exports.AnalyticsController = AnalyticsController;
__decorate([
    openapi.ApiOperation({ summary: "#2, #3: batched page_view / page_leave / course_view events (sendBeacon)." }),
    (0, decorators_1.Public)(),
    (0, throttler_1.Throttle)({ default: { limit: 60, ttl: 60_000 } }),
    (0, common_1.HttpCode)(202),
    (0, common_1.Post)('events'),
    openapi.ApiResponse({ status: 202 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, analytics_dto_1.EventsDto]),
    __metadata("design:returntype", void 0)
], AnalyticsController.prototype, "events", null);
__decorate([
    openapi.ApiOperation({ summary: "X-06: first-visit UTM / click ids / referrer for the anon_id cookie." }),
    (0, decorators_1.Public)(),
    (0, throttler_1.Throttle)({ default: { limit: 30, ttl: 60_000 } }),
    (0, common_1.HttpCode)(204),
    (0, common_1.Post)('touch'),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, analytics_dto_1.TouchDto]),
    __metadata("design:returntype", Promise)
], AnalyticsController.prototype, "touch", null);
exports.AnalyticsController = AnalyticsController = __decorate([
    (0, swagger_1.ApiTags)('analytics'),
    (0, common_1.Controller)('analytics'),
    __metadata("design:paramtypes", [analytics_service_1.AnalyticsService])
], AnalyticsController);
//# sourceMappingURL=analytics.controller.js.map