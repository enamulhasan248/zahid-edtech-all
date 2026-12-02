"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var InfraModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfraModule = void 0;
exports.redisOptions = redisOptions;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const nestjs_pino_1 = require("nestjs-pino");
const observability_1 = require("../common/observability");
const course_access_service_1 = require("../common/auth/course-access.service");
const env_1 = require("../config/env");
const prisma_service_1 = require("./prisma.service");
const redis_1 = require("./redis");
/** Env, Prisma, Redis and JWT signing for both processes. Tests pass their own env. */
let InfraModule = InfraModule_1 = class InfraModule {
    static forRoot(env) {
        return {
            module: InfraModule_1,
            imports: [nestjs_pino_1.LoggerModule.forRoot((0, observability_1.loggerParams)(env)), jwt_1.JwtModule.register({ global: true, secret: env.JWT_ACCESS_SECRET, signOptions: { expiresIn: env.JWT_ACCESS_TTL_SECONDS } })],
            providers: [{ provide: env_1.ENV, useValue: env }, prisma_service_1.PrismaService, redis_1.RedisService, course_access_service_1.CourseAccessService],
            exports: [env_1.ENV, prisma_service_1.PrismaService, redis_1.RedisService, course_access_service_1.CourseAccessService],
        };
    }
};
exports.InfraModule = InfraModule;
exports.InfraModule = InfraModule = InfraModule_1 = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({})
], InfraModule);
/** ioredis / BullMQ connection options from a redis:// URL. */
function redisOptions(url) {
    const u = new URL(url);
    return {
        host: u.hostname,
        port: Number(u.port || 6379),
        password: u.password ? decodeURIComponent(u.password) : undefined,
        db: Number(u.pathname.replace('/', '') || 0),
        maxRetriesPerRequest: null, // BullMQ requirement
    };
}
//# sourceMappingURL=infra.module.js.map