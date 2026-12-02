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
exports.HealthController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const decorators_1 = require("../common/auth/decorators");
const prisma_service_1 = require("../infra/prisma.service");
const redis_1 = require("../infra/redis");
const object_storage_1 = require("../ports/object-storage");
function within(p, ms = 2000) {
    let timer;
    const timeout = new Promise((_, reject) => (timer = setTimeout(() => reject(new Error('timeout')), ms)));
    return Promise.race([p, timeout]).finally(() => clearTimeout(timer));
}
/** `/healthz` process up; `/readyz` dependencies reachable (Arch §11), used by the deploy script. */
let HealthController = class HealthController {
    constructor(prisma, redis, storage) {
        this.prisma = prisma;
        this.redis = redis;
        this.storage = storage;
    }
    healthz() {
        return { status: 'ok' };
    }
    async readyz(res) {
        const check = async (fn) => within(fn()).then(() => 'ok', () => 'down');
        const result = {
            mysql: await check(() => this.prisma.db.$queryRaw `SELECT 1`),
            redis: await check(() => this.redis.client.ping()),
            s3: await check(() => this.storage.ping()),
        };
        res.status(Object.values(result).every((v) => v === 'ok') ? 200 : 503);
        return result;
    }
};
exports.HealthController = HealthController;
__decorate([
    (0, common_1.Get)('healthz'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "healthz", null);
__decorate([
    (0, common_1.Get)('readyz'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], HealthController.prototype, "readyz", null);
exports.HealthController = HealthController = __decorate([
    (0, swagger_1.ApiExcludeController)(),
    (0, decorators_1.Public)(),
    (0, throttler_1.SkipThrottle)(),
    (0, common_1.Controller)(),
    __param(2, (0, common_1.Inject)(object_storage_1.OBJECT_STORAGE)),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_1.RedisService, Object])
], HealthController);
//# sourceMappingURL=health.controller.js.map