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
exports.StudioCoursesController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const request_context_1 = require("../../common/request-context");
const courses_dto_1 = require("./courses.dto");
const courses_service_1 = require("./courses.service");
/** Studio side of courses (api-contract.md Studio — courses). Course-role misses answer 404. */
let StudioCoursesController = class StudioCoursesController {
    constructor(courses) {
        this.courses = courses;
    }
    list(ctx) {
        return this.courses.studioList(ctx);
    }
    create(ctx, dto) {
        return this.courses.create(ctx, dto);
    }
    detail(ctx, id) {
        return this.courses.studioDetail(ctx, id);
    }
    update(ctx, id, dto) {
        return this.courses.update(ctx, id, dto);
    }
    publish(ctx, id) {
        return this.courses.setStatus(ctx, id, 'PUBLISHED');
    }
    /** CA-02; platform admins pass the course-role guard too (A-03). */
    unpublish(ctx, id, dto) {
        return this.courses.setStatus(ctx, id, 'UNPUBLISHED', dto.reason);
    }
    async remove(ctx, id, dto) {
        await this.courses.softDelete(ctx, id, dto.reason);
    }
    teachers(id) {
        return this.courses.teachers(id);
    }
    addTeacher(ctx, id, dto) {
        return this.courses.addTeacher(ctx, id, dto.userId);
    }
    removeTeacher(ctx, id, userId) {
        return this.courses.removeTeacher(ctx, id, userId);
    }
    /** Add-teacher search: course admins only, so the teacher list isn't public to every teacher. */
    async searchTeachers(ctx, q) {
        return this.courses.searchTeachers(ctx, q.q);
    }
    coupons(id) {
        return this.courses.coupons(id);
    }
    createCoupon(ctx, id, dto) {
        return this.courses.createCoupon(ctx, id, dto);
    }
    updateCoupon(ctx, id, dto) {
        return this.courses.updateCoupon(ctx, id, dto);
    }
};
exports.StudioCoursesController = StudioCoursesController;
__decorate([
    (0, decorators_1.Roles)('TEACHER', 'PLATFORM_ADMIN'),
    (0, common_1.Get)('studio/courses'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "list", null);
__decorate([
    (0, decorators_1.Roles)('TEACHER', 'PLATFORM_ADMIN'),
    (0, common_1.Post)('courses'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, courses_dto_1.CreateCourseDto]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "create", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER'),
    (0, common_1.Get)('studio/courses/:courseId'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "detail", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER'),
    (0, common_1.Patch)('courses/:courseId'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, courses_dto_1.UpdateCourseDto]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "update", null);
__decorate([
    (0, decorators_1.CourseRole)('COURSE_ADMIN'),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('courses/:courseId/publish'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "publish", null);
__decorate([
    openapi.ApiOperation({ summary: "CA-02; platform admins pass the course-role guard too (A-03)." }),
    (0, decorators_1.CourseRole)('COURSE_ADMIN'),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('courses/:courseId/unpublish'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, courses_dto_1.ReasonOptionalDto]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "unpublish", null);
__decorate([
    (0, decorators_1.CourseRole)('COURSE_ADMIN'),
    (0, common_1.HttpCode)(204),
    (0, common_1.Delete)('courses/:courseId'),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, courses_dto_1.DeleteCourseDto]),
    __metadata("design:returntype", Promise)
], StudioCoursesController.prototype, "remove", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER'),
    (0, common_1.Get)('courses/:courseId/teachers'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "teachers", null);
__decorate([
    (0, decorators_1.CourseRole)('COURSE_ADMIN'),
    (0, common_1.Post)('courses/:courseId/teachers'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, courses_dto_1.AddTeacherDto]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "addTeacher", null);
__decorate([
    (0, decorators_1.CourseRole)('COURSE_ADMIN'),
    (0, common_1.Delete)('courses/:courseId/teachers/:userId'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __param(2, (0, common_1.Param)('userId', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "removeTeacher", null);
__decorate([
    openapi.ApiOperation({ summary: "Add-teacher search: course admins only, so the teacher list isn't public to every teacher." }),
    (0, decorators_1.Roles)('TEACHER', 'PLATFORM_ADMIN'),
    (0, common_1.Get)('studio/teachers'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, courses_dto_1.TeacherSearchQuery]),
    __metadata("design:returntype", Promise)
], StudioCoursesController.prototype, "searchTeachers", null);
__decorate([
    (0, decorators_1.CourseRole)('COURSE_ADMIN'),
    (0, common_1.Get)('courses/:courseId/coupons'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "coupons", null);
__decorate([
    (0, decorators_1.CourseRole)('COURSE_ADMIN'),
    (0, common_1.Post)('courses/:courseId/coupons'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, courses_dto_1.CouponDto]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "createCoupon", null);
__decorate([
    (0, decorators_1.CourseRole)('COURSE_ADMIN', 'id', 'coupon'),
    (0, common_1.Patch)('coupons/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, courses_dto_1.UpdateCouponDto]),
    __metadata("design:returntype", void 0)
], StudioCoursesController.prototype, "updateCoupon", null);
exports.StudioCoursesController = StudioCoursesController = __decorate([
    (0, swagger_1.ApiTags)('studio'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [courses_service_1.CoursesService])
], StudioCoursesController);
//# sourceMappingURL=courses.controller.js.map