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
exports.AdminCoursesController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const request_context_1 = require("../../common/request-context");
const prisma_service_1 = require("../../infra/prisma.service");
const content_service_1 = require("../content/content.service");
const courses_service_1 = require("../courses/courses.service");
const learning_service_1 = require("../learning/learning.service");
const admin_dto_1 = require("./admin.dto");
/** A-03, A-04, T-07 restore (platform admin only; others get 404). Unpublish any course: POST /courses/:id/unpublish. */
let AdminCoursesController = class AdminCoursesController {
    constructor(courses, content, learning, prisma) {
        this.courses = courses;
        this.content = content;
        this.learning = learning;
        this.prisma = prisma;
    }
    list(q) {
        return this.courses.adminList(q);
    }
    detail(id) {
        return this.courses.adminDetail(id);
    }
    reassign(ctx, id, dto) {
        return this.courses.reassignAdmin(ctx, id, dto.userId, dto.reason);
    }
    /** W3-07: delete batches across courses (or one course). */
    async deleted(q) {
        const ids = q.courseId ? [q.courseId] : (await this.prisma.db.contentNode.findMany({ where: { deletedAt: { not: null } }, distinct: ['courseId'], select: { courseId: true } })).map((r) => r.courseId);
        const out = [];
        for (const courseId of ids)
            out.push(...(await this.content.deleted(courseId)).map((b) => ({ ...b, courseId })));
        return out.sort((a, b) => +new Date(b.deletedAt) - +new Date(a.deletedAt));
    }
    restore(ctx, id, dto) {
        return this.content.restore(ctx, id, dto.reason);
    }
    /** Brief Q13: turn down a restore request (restoring the batch closes it automatically). */
    declineRestore(ctx, id, dto) {
        return this.content.declineRestore(ctx, id, dto.reason);
    }
    enrollments(q) {
        return this.learning.adminList(q);
    }
    grant(ctx, dto) {
        return this.learning.grant(ctx, dto.userId, dto.courseId, dto.reason);
    }
    revoke(ctx, id, dto) {
        return this.learning.revoke(ctx, id, dto.reason);
    }
};
exports.AdminCoursesController = AdminCoursesController;
__decorate([
    (0, common_1.Get)('courses'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [admin_dto_1.AdminCourseQuery]),
    __metadata("design:returntype", void 0)
], AdminCoursesController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('courses/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AdminCoursesController.prototype, "detail", null);
__decorate([
    (0, common_1.Put)('courses/:id/admin'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, admin_dto_1.ReassignAdminDto]),
    __metadata("design:returntype", void 0)
], AdminCoursesController.prototype, "reassign", null);
__decorate([
    openapi.ApiOperation({ summary: "W3-07: delete batches across courses (or one course)." }),
    (0, common_1.Get)('deleted'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [admin_dto_1.DeletedQuery]),
    __metadata("design:returntype", Promise)
], AdminCoursesController.prototype, "deleted", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('nodes/:id/restore'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, admin_dto_1.AdminReasonDto]),
    __metadata("design:returntype", void 0)
], AdminCoursesController.prototype, "restore", null);
__decorate([
    openapi.ApiOperation({ summary: "Brief Q13: turn down a restore request (restoring the batch closes it automatically)." }),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('restore-requests/:id/decline'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, admin_dto_1.AdminReasonDto]),
    __metadata("design:returntype", void 0)
], AdminCoursesController.prototype, "declineRestore", null);
__decorate([
    (0, common_1.Get)('enrollments'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [admin_dto_1.EnrollmentQuery]),
    __metadata("design:returntype", void 0)
], AdminCoursesController.prototype, "enrollments", null);
__decorate([
    (0, common_1.Post)('enrollments'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, admin_dto_1.GrantDto]),
    __metadata("design:returntype", void 0)
], AdminCoursesController.prototype, "grant", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('enrollments/:id/revoke'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, admin_dto_1.AdminReasonDto]),
    __metadata("design:returntype", void 0)
], AdminCoursesController.prototype, "revoke", null);
exports.AdminCoursesController = AdminCoursesController = __decorate([
    (0, swagger_1.ApiTags)('admin'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, decorators_1.Roles)('PLATFORM_ADMIN'),
    (0, common_1.Controller)('admin'),
    __metadata("design:paramtypes", [courses_service_1.CoursesService,
        content_service_1.ContentService,
        learning_service_1.LearningService,
        prisma_service_1.PrismaService])
], AdminCoursesController);
//# sourceMappingURL=admin-courses.controller.js.map