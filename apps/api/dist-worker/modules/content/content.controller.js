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
exports.ContentController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const request_context_1 = require("../../common/request-context");
const content_dto_1 = require("./content.dto");
const content_service_1 = require("./content.service");
/** Course tree, drafts, publish, delete (api-contract.md Studio — content). */
let ContentController = class ContentController {
    constructor(content) {
        this.content = content;
    }
    tree(courseId) {
        return this.content.tree(courseId);
    }
    deleted(courseId) {
        return this.content.deleted(courseId);
    }
    /** The course comes from the body (`courseId`). */
    create(ctx, dto) {
        return this.content.create(ctx, dto);
    }
    update(ctx, id, dto) {
        return this.content.update(ctx, id, dto);
    }
    revisions(id) {
        return this.content.revisions(id);
    }
    saveDraft(ctx, id, dto) {
        return this.content.saveDraft(ctx, id, dto);
    }
    publish(ctx, id) {
        return this.content.publish(ctx, id);
    }
    unpublish(ctx, id) {
        return this.content.unpublish(ctx, id);
    }
    /** W2-13 (Brief Q13): ask the platform admin to restore a deleted batch. */
    requestRestore(ctx, id, dto) {
        return this.content.requestRestore(ctx, id, dto.reason);
    }
    remove(ctx, id) {
        return this.content.softDelete(ctx, id);
    }
};
exports.ContentController = ContentController;
__decorate([
    (0, decorators_1.CourseRole)('TEACHER'),
    (0, common_1.Get)('courses/:courseId/nodes'),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "tree", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER'),
    (0, common_1.Get)('courses/:courseId/deleted'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "deleted", null);
__decorate([
    openapi.ApiOperation({ summary: "The course comes from the body (`courseId`)." }),
    (0, decorators_1.CourseRole)('TEACHER'),
    (0, common_1.Post)('nodes'),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, content_dto_1.CreateNodeDto]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "create", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'node'),
    (0, common_1.Patch)('nodes/:id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, content_dto_1.UpdateNodeDto]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "update", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'node'),
    (0, common_1.Get)('nodes/:id/revisions'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "revisions", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'node'),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('nodes/:id/draft'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, content_dto_1.DraftDto]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "saveDraft", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'node'),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('nodes/:id/publish'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "publish", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'node'),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('nodes/:id/unpublish'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "unpublish", null);
__decorate([
    openapi.ApiOperation({ summary: "W2-13 (Brief Q13): ask the platform admin to restore a deleted batch." }),
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'node'),
    (0, common_1.Post)('nodes/:id/restore-request'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, content_dto_1.RestoreRequestDto]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "requestRestore", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'node'),
    (0, common_1.Delete)('nodes/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "remove", null);
exports.ContentController = ContentController = __decorate([
    (0, swagger_1.ApiTags)('studio'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [content_service_1.ContentService])
], ContentController);
//# sourceMappingURL=content.controller.js.map