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
exports.AdminAnalyticsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const request_context_1 = require("../../common/request-context");
const analytics_dto_1 = require("./analytics.dto");
const reports_service_1 = require("./reports.service");
/** A-07 dashboard: metrics #1–#12 (requirements-trace.md maps each metric to its endpoint). */
let AdminAnalyticsController = class AdminAnalyticsController {
    constructor(reports) {
        this.reports = reports;
    }
    overview(q) {
        return this.reports.overview(this.reports.period(q.from, q.to));
    }
    acquisition(q) {
        return this.reports.acquisition(this.reports.period(q.from, q.to));
    }
    courses(q) {
        return this.reports.courses(this.reports.period(q.from, q.to), q.courseId);
    }
    sales(q) {
        return this.reports.sales(this.reports.period(q.from, q.to));
    }
    engagement(q) {
        return this.reports.engagement(this.reports.period(q.from, q.to));
    }
    adSpend(q) {
        return this.reports.adSpend(this.reports.period(q.from, q.to));
    }
    addSpend(ctx, dto) {
        return this.reports.addSpend(ctx, dto);
    }
    updateSpend(ctx, id, dto) {
        return this.reports.updateSpend(ctx, id, dto);
    }
    async deleteSpend(ctx, id) {
        await this.reports.deleteSpend(ctx, id);
    }
};
exports.AdminAnalyticsController = AdminAnalyticsController;
__decorate([
    (0, common_1.Get)('analytics/overview'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [analytics_dto_1.AnalyticsQuery]),
    __metadata("design:returntype", void 0)
], AdminAnalyticsController.prototype, "overview", null);
__decorate([
    (0, common_1.Get)('analytics/acquisition'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [analytics_dto_1.AnalyticsQuery]),
    __metadata("design:returntype", void 0)
], AdminAnalyticsController.prototype, "acquisition", null);
__decorate([
    (0, common_1.Get)('analytics/courses'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [analytics_dto_1.AnalyticsQuery]),
    __metadata("design:returntype", void 0)
], AdminAnalyticsController.prototype, "courses", null);
__decorate([
    (0, common_1.Get)('analytics/sales'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [analytics_dto_1.AnalyticsQuery]),
    __metadata("design:returntype", void 0)
], AdminAnalyticsController.prototype, "sales", null);
__decorate([
    (0, common_1.Get)('analytics/engagement'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [analytics_dto_1.AnalyticsQuery]),
    __metadata("design:returntype", void 0)
], AdminAnalyticsController.prototype, "engagement", null);
__decorate([
    (0, common_1.Get)('ad-spend'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [analytics_dto_1.AnalyticsQuery]),
    __metadata("design:returntype", void 0)
], AdminAnalyticsController.prototype, "adSpend", null);
__decorate([
    (0, common_1.Post)('ad-spend'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, analytics_dto_1.AdSpendDto]),
    __metadata("design:returntype", void 0)
], AdminAnalyticsController.prototype, "addSpend", null);
__decorate([
    (0, common_1.Patch)('ad-spend/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, analytics_dto_1.UpdateAdSpendDto]),
    __metadata("design:returntype", void 0)
], AdminAnalyticsController.prototype, "updateSpend", null);
__decorate([
    (0, common_1.HttpCode)(204),
    (0, common_1.Delete)('ad-spend/:id'),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], AdminAnalyticsController.prototype, "deleteSpend", null);
exports.AdminAnalyticsController = AdminAnalyticsController = __decorate([
    (0, swagger_1.ApiTags)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.Roles)('PLATFORM_ADMIN'),
    (0, common_1.Controller)('admin'),
    __metadata("design:paramtypes", [reports_service_1.ReportsService])
], AdminAnalyticsController);
//# sourceMappingURL=admin-analytics.controller.js.map