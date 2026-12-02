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
exports.AttemptsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ids_1 = require("../../common/ids");
const request_context_1 = require("../../common/request-context");
const attempts_dto_1 = require("./attempts.dto");
const attempts_service_1 = require("./attempts.service");
/** S-05 (api-contract.md Quizzes — student). */
let AttemptsController = class AttemptsController {
    constructor(attempts) {
        this.attempts = attempts;
    }
    overview(ctx, id) {
        return this.attempts.overview(ctx, id);
    }
    start(ctx, id) {
        return this.attempts.start(ctx, id);
    }
    get(ctx, id) {
        return this.attempts.view(id, ctx);
    }
    async save(ctx, id, dto) {
        await this.attempts.saveAnswers(ctx, id, dto.answers);
    }
    submit(ctx, id) {
        return this.attempts.submit(ctx, id);
    }
    mine(ctx, q) {
        return this.attempts.mine(ctx, q.quizId);
    }
};
exports.AttemptsController = AttemptsController;
__decorate([
    (0, common_1.Get)('quizzes/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AttemptsController.prototype, "overview", null);
__decorate([
    (0, common_1.Post)('quizzes/:id/attempts'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AttemptsController.prototype, "start", null);
__decorate([
    (0, common_1.Get)('attempts/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AttemptsController.prototype, "get", null);
__decorate([
    (0, common_1.HttpCode)(204),
    (0, common_1.Put)('attempts/:id/answers'),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, attempts_dto_1.SaveAnswersDto]),
    __metadata("design:returntype", Promise)
], AttemptsController.prototype, "save", null);
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('attempts/:id/submit'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Param)('id', ids_1.IdPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], AttemptsController.prototype, "submit", null);
__decorate([
    (0, common_1.Get)('me/attempts'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, request_context_1.Ctx)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, attempts_dto_1.MyAttemptsQuery]),
    __metadata("design:returntype", void 0)
], AttemptsController.prototype, "mine", null);
exports.AttemptsController = AttemptsController = __decorate([
    (0, swagger_1.ApiTags)('quizzes'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [attempts_service_1.AttemptsService])
], AttemptsController);
//# sourceMappingURL=attempts.controller.js.map