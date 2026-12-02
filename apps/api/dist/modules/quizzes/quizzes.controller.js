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
exports.QuizBuilderController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const decorators_1 = require("../../common/auth/decorators");
const ids_1 = require("../../common/ids");
const request_context_1 = require("../../common/request-context");
const quizzes_dto_1 = require("./quizzes.dto");
const quizzes_service_1 = require("./quizzes.service");
/** Quiz builder (T-05). Taking quizzes: slice 3. */
let QuizBuilderController = class QuizBuilderController {
    constructor(quizzes) {
        this.quizzes = quizzes;
    }
    get(id) {
        return this.quizzes.studio(id);
    }
    update(ctx, id, dto) {
        return this.quizzes.updateSettings(ctx, id, dto);
    }
    addQuestion(ctx, id, dto) {
        return this.quizzes.addQuestion(ctx, id, dto);
    }
    updateQuestion(ctx, id, dto) {
        return this.quizzes.updateQuestion(ctx, id, dto);
    }
    removeQuestion(ctx, id) {
        return this.quizzes.removeQuestion(ctx, id);
    }
};
exports.QuizBuilderController = QuizBuilderController;
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'quiz'),
    (0, common_1.Get)('studio/quizzes/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], QuizBuilderController.prototype, "get", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'quiz'),
    (0, common_1.Patch)('quizzes/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, quizzes_dto_1.QuizSettingsDto]),
    __metadata("design:returntype", void 0)
], QuizBuilderController.prototype, "update", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'quiz'),
    (0, common_1.Post)('quizzes/:id/questions'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, quizzes_dto_1.QuestionDto]),
    __metadata("design:returntype", void 0)
], QuizBuilderController.prototype, "addQuestion", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'question'),
    (0, common_1.Patch)('questions/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, quizzes_dto_1.QuestionDto]),
    __metadata("design:returntype", void 0)
], QuizBuilderController.prototype, "updateQuestion", null);
__decorate([
    (0, decorators_1.CourseRole)('TEACHER', 'id', 'question'),
    (0, common_1.Delete)('questions/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], QuizBuilderController.prototype, "removeQuestion", null);
exports.QuizBuilderController = QuizBuilderController = __decorate([
    (0, swagger_1.ApiTags)('studio'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [quizzes_service_1.QuizzesService])
], QuizBuilderController);
//# sourceMappingURL=quizzes.controller.js.map