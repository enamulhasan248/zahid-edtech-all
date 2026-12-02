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
exports.CatalogController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const request_context_1 = require("../../common/request-context");
const catalog_dto_1 = require("./catalog.dto");
const catalog_service_1 = require("./catalog.service");
const content_service_1 = require("./content.service");
/** Public catalog (V-01…V-03, #12, D-015 teachers). A valid token, if sent, lets owners see unpublished pages. */
let CatalogController = class CatalogController {
    constructor(catalog, content) {
        this.catalog = catalog;
        this.content = content;
    }
    /** S-03, S-04, V-04: one lesson or quiz (live revision), access by fn_can_access_node; free previews for visitors. */
    node(ctx, id) {
        return this.content.learnerView(ctx, id, (courseId) => this.catalog.outlineOf(courseId));
    }
    list(q) {
        return this.catalog.list(q);
    }
    search(ctx, q) {
        return this.catalog.list(q, ctx, true);
    }
    detail(ctx, slug) {
        return this.catalog.detail(slug, ctx);
    }
    outline(ctx, slug) {
        return this.catalog.outline(slug, ctx);
    }
    teachers(q) {
        return this.catalog.teachers(q);
    }
    teacher(id) {
        return this.catalog.teacher(id);
    }
};
exports.CatalogController = CatalogController;
__decorate([
    openapi.ApiOperation({ summary: "S-03, S-04, V-04: one lesson or quiz (live revision), access by fn_can_access_node; free previews for visitors." }),
    (0, common_1.Get)('nodes/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], CatalogController.prototype, "node", null);
__decorate([
    (0, common_1.Get)('courses'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [catalog_dto_1.CourseQueryDto]),
    __metadata("design:returntype", void 0)
], CatalogController.prototype, "list", null);
__decorate([
    (0, throttler_1.Throttle)({ default: { limit: 60, ttl: 60_000 } }),
    (0, common_1.Get)('search'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, catalog_dto_1.CourseQueryDto]),
    __metadata("design:returntype", void 0)
], CatalogController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('courses/:slug'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], CatalogController.prototype, "detail", null);
__decorate([
    (0, common_1.Get)('courses/:slug/outline'),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], CatalogController.prototype, "outline", null);
__decorate([
    (0, common_1.Get)('teachers'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [catalog_dto_1.TeacherQueryDto]),
    __metadata("design:returntype", void 0)
], CatalogController.prototype, "teachers", null);
__decorate([
    (0, common_1.Get)('teachers/:id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CatalogController.prototype, "teacher", null);
exports.CatalogController = CatalogController = __decorate([
    (0, swagger_1.ApiTags)('catalog'),
    (0, decorators_1.Public)(),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [catalog_service_1.CatalogService,
        content_service_1.ContentService])
], CatalogController);
//# sourceMappingURL=catalog.controller.js.map