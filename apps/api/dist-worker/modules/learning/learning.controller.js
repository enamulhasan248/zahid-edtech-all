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
exports.CourseStudentsController = exports.LearningController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const pagination_1 = require("../../common/pagination");
const request_context_1 = require("../../common/request-context");
const learning_dto_1 = require("./learning.dto");
const learning_service_1 = require("./learning.service");
/** S-03, S-06 (api-contract.md Learning). Ownership: always the caller's own rows. */
let LearningController = class LearningController {
    constructor(learning) {
        this.learning = learning;
    }
    myCourses(ctx) {
        return this.learning.myCourses(ctx);
    }
    progress(ctx, courseId) {
        return this.learning.courseProgress(ctx, courseId);
    }
    certificate(ctx, courseId) {
        return this.learning.certificate(ctx, courseId);
    }
    save(ctx, nodeId, dto) {
        return this.learning.saveProgress(ctx, nodeId, dto);
    }
};
exports.LearningController = LearningController;
__decorate([
    (0, common_1.Get)('courses'),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, request_context_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LearningController.prototype, "myCourses", null);
__decorate([
    (0, common_1.Get)('courses/:courseId/progress'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], LearningController.prototype, "progress", null);
__decorate([
    (0, common_1.Get)('courses/:courseId/certificate'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], LearningController.prototype, "certificate", null);
__decorate([
    (0, throttler_1.Throttle)({ default: { limit: 120, ttl: 60_000 } }),
    (0, common_1.Put)('progress/:nodeId'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('nodeId', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, learning_dto_1.ProgressDto]),
    __metadata("design:returntype", void 0)
], LearningController.prototype, "save", null);
exports.LearningController = LearningController = __decorate([
    (0, swagger_1.ApiTags)('learning'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('me'),
    __metadata("design:paramtypes", [learning_service_1.LearningService])
], LearningController);
/** T-09: course teachers see enrollments and completion for their course. */
let CourseStudentsController = class CourseStudentsController {
    constructor(learning) {
        this.learning = learning;
    }
    students(courseId, q) {
        return this.learning.courseStudents(courseId, q);
    }
};
exports.CourseStudentsController = CourseStudentsController;
__decorate([
    (0, decorators_1.CourseRole)('TEACHER'),
    (0, common_1.Get)(':courseId/enrollments'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('courseId', ids_1.IdPipe)),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, pagination_1.PageQuery]),
    __metadata("design:returntype", void 0)
], CourseStudentsController.prototype, "students", null);
exports.CourseStudentsController = CourseStudentsController = __decorate([
    (0, swagger_1.ApiTags)('studio'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('courses'),
    __metadata("design:paramtypes", [learning_service_1.LearningService])
], CourseStudentsController);
//# sourceMappingURL=learning.controller.js.map