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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CourseRoleGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const errors_1 = require("../errors");
const course_access_service_1 = require("./course-access.service");
const decorators_1 = require("./decorators");
/** Pipeline step 5b: course role for the course behind a route param. Misses answer 404 (D-011). */
let CourseRoleGuard = class CourseRoleGuard {
    constructor(reflector, access) {
        this.reflector = reflector;
        this.access = access;
    }
    async canActivate(context) {
        const rule = this.reflector.getAllAndOverride(decorators_1.COURSE_ROLE, [context.getHandler(), context.getClass()]);
        if (!rule)
            return true;
        const req = context.switchToHttp().getRequest();
        const user = req.user;
        if (!user)
            throw new errors_1.AppError('UNAUTHORIZED');
        const raw = req.params[rule.param] ?? req.body?.[rule.param];
        const id = typeof raw === 'string' ? raw : undefined;
        const courseId = id ? await this.access.courseIdOf(rule.resource, id) : null;
        if (!courseId)
            throw new errors_1.AppError('NOT_FOUND');
        if (user.role === 'PLATFORM_ADMIN')
            return true;
        const role = await this.access.roleOf(user.id, courseId);
        const ok = rule.role === 'TEACHER' ? role !== null : role === 'COURSE_ADMIN';
        if (!ok)
            throw new errors_1.AppError('NOT_FOUND');
        return true;
    }
};
exports.CourseRoleGuard = CourseRoleGuard;
exports.CourseRoleGuard = CourseRoleGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector,
        course_access_service_1.CourseAccessService])
], CourseRoleGuard);
//# sourceMappingURL=course-role.guard.js.map