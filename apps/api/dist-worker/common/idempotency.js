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
exports.Idempotent = exports.IDEMPOTENT = exports.IdempotencyInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
const redis_1 = require("../infra/redis");
const errors_1 = require("./errors");
const TTL_SECONDS = 24 * 3600; // Arch §4 Concurrency
const KEY = /^[A-Za-z0-9_-]{8,128}$/;
/**
 * Idempotency-Key on payment-starting and refund routes: a repeat with the same key gets the first response;
 * a repeat while the first is still running gets 409 IDEMPOTENCY_IN_PROGRESS. Errors are not cached (retry is fine).
 */
let IdempotencyInterceptor = class IdempotencyInterceptor {
    constructor(redis) {
        this.redis = redis;
    }
    async intercept(context, next) {
        const req = context.switchToHttp().getRequest();
        const res = context.switchToHttp().getResponse();
        const given = req.get('idempotency-key');
        if (!given || !KEY.test(given))
            throw new errors_1.AppError('VALIDATION_FAILED', { fields: { 'idempotency-key': given ? 'INVALID' : 'REQUIRED' } });
        const key = `idem:${req.user?.id ?? 'anon'}:${req.method}:${req.route?.path ?? req.path}:${given}`;
        const r = this.redis.client;
        const claimed = await r.set(key, JSON.stringify({ state: 'running' }), 'EX', TTL_SECONDS, 'NX');
        if (!claimed) {
            const prior = JSON.parse((await r.get(key)) ?? '{"state":"running"}');
            if (prior.state !== 'done')
                throw new errors_1.AppError('IDEMPOTENCY_IN_PROGRESS');
            res.status(prior.status);
            res.setHeader('idempotent-replayed', 'true');
            return (0, rxjs_1.of)(prior.body);
        }
        return next.handle().pipe((0, operators_1.mergeMap)((body) => (0, rxjs_1.from)(r.set(key, JSON.stringify({ state: 'done', status: res.statusCode, body }), 'EX', TTL_SECONDS).then(() => body))), (0, operators_1.catchError)((e) => (0, rxjs_1.from)(r.del(key).then(() => Promise.reject(e)))));
    }
};
exports.IdempotencyInterceptor = IdempotencyInterceptor;
exports.IdempotencyInterceptor = IdempotencyInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [redis_1.RedisService])
], IdempotencyInterceptor);
exports.IDEMPOTENT = 'idempotent';
/** `@Idempotent()` on a route: requires the Idempotency-Key header. */
const Idempotent = () => (0, common_1.applyDecorators)((0, common_1.SetMetadata)(exports.IDEMPOTENT, true), (0, common_1.UseInterceptors)(IdempotencyInterceptor));
exports.Idempotent = Idempotent;
//# sourceMappingURL=idempotency.js.map