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
exports.MediaController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const request_context_1 = require("../../common/request-context");
const media_dto_1 = require("./media.dto");
const errors_1 = require("../../common/errors");
const users_dto_1 = require("../users/users.dto");
const users_service_1 = require("../users/users.service");
const media_service_1 = require("./media.service");
/** T-04 uploads (api-contract.md Studio — media). */
let MediaController = class MediaController {
    constructor(media, users) {
        this.media = media;
        this.users = users;
    }
    /** W2-20 / W1-15 profile photo: presigned upload of the caller's own image (no course). */
    avatarUpload(ctx, dto) {
        return this.media.createUpload(ctx, { ...dto, courseId: null, kind: 'IMAGE' });
    }
    /** Checks the stored file, then makes it the caller's public photo. */
    async avatarComplete(ctx, id) {
        const a = await this.media.require(id);
        if (a.courseId || a.createdById !== ctx.userId)
            throw new errors_1.AppError('NOT_FOUND');
        await this.media.complete(ctx, id);
        return this.users.setAvatar(ctx, id);
    }
    createUpload(ctx, dto) {
        return this.media.createUpload(ctx, dto);
    }
    complete(ctx, id) {
        return this.media.complete(ctx, id);
    }
    list(courseId) {
        return this.media.list(courseId);
    }
    async remove(ctx, id) {
        await this.media.remove(ctx, id);
    }
    /** X-03: per-view signed URL (5 min file / 2 h video token). Never cached. */
    async url(ctx, id, q, res) {
        res.setHeader('cache-control', 'no-store');
        return this.media.signedUrl(ctx, id, q.nodeId);
    }
    /** Stable URL for course thumbnails / teacher avatars on cached public pages. */
    async publicImage(id, res) {
        res.setHeader('cache-control', 'public, max-age=240');
        res.redirect(302, await this.media.publicImage(id));
    }
    /** Video host → us; signature checked on the raw body. Unknown provider or bad signature = 404. */
    async webhook(provider, req, body) {
        await this.media.webhook(provider, req.headers, req.rawBody, body);
    }
};
exports.MediaController = MediaController;
__decorate([
    openapi.ApiOperation({ summary: "W2-20 / W1-15 profile photo: presigned upload of the caller's own image (no course)." }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('me/avatar'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, users_dto_1.AvatarUploadDto]),
    __metadata("design:returntype", void 0)
], MediaController.prototype, "avatarUpload", null);
__decorate([
    openapi.ApiOperation({ summary: "Checks the stored file, then makes it the caller's public photo." }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('me/avatar/:id/complete'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "avatarComplete", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.CourseRole)('TEACHER'),
    (0, common_1.Post)('media/uploads'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, media_dto_1.CreateUploadDto]),
    __metadata("design:returntype", void 0)
], MediaController.prototype, "createUpload", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'media'),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('media/uploads/:id/complete'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], MediaController.prototype, "complete", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.CourseRole)('TEACHER'),
    (0, common_1.Get)('courses/:courseId/media'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MediaController.prototype, "list", null);
__decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'media'),
    (0, common_1.HttpCode)(204),
    (0, common_1.Delete)('media/:id'),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "remove", null);
__decorate([
    openapi.ApiOperation({ summary: "X-03: per-view signed URL (5 min file / 2 h video token). Never cached." }),
    (0, decorators_1.Public)(),
    (0, throttler_1.Throttle)({ default: { limit: 120, ttl: 60_000 } }),
    (0, common_1.Get)('media/:id/url'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Query)()),
    __param(3, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, media_dto_1.MediaUrlQuery, Object]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "url", null);
__decorate([
    openapi.ApiOperation({ summary: "Stable URL for course thumbnails / teacher avatars on cached public pages." }),
    (0, decorators_1.Public)(),
    (0, throttler_1.SkipThrottle)(),
    (0, common_1.Get)('media/:id/public'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "publicImage", null);
__decorate([
    openapi.ApiOperation({ summary: "Video host \u2192 us; signature checked on the raw body. Unknown provider or bad signature = 404." }),
    (0, decorators_1.Public)(),
    (0, throttler_1.SkipThrottle)(),
    (0, common_1.HttpCode)(204),
    (0, common_1.Post)('media/webhooks/:provider'),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('provider')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], MediaController.prototype, "webhook", null);
exports.MediaController = MediaController = __decorate([
    (0, swagger_1.ApiTags)('media'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [media_service_1.MediaService,
        users_service_1.UsersService])
], MediaController);
//# sourceMappingURL=media.controller.js.map