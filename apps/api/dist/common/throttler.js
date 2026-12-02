"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppThrottlerGuard = exports.RedisThrottlerStorage = void 0;
const common_1 = require("@nestjs/common");
const throttler_1 = require("@nestjs/throttler");
const errors_1 = require("./errors");
/** Fixed-window counters in Redis, shared by every API process (pipeline step 3). */
class RedisThrottlerStorage {
    constructor(redis) {
        this.redis = redis;
    }
    async increment(key, ttl, limit, blockDuration, name) {
        try {
            return await this.count(key, ttl, limit, blockDuration, name);
        }
        catch {
            // Redis down: rate limits pause, requests still work (Arch §11 failure table).
            return { totalHits: 0, timeToExpire: 0, isBlocked: false, timeToBlockExpire: 0 };
        }
    }
    async count(key, ttl, limit, blockDuration, name) {
        const r = this.redis.client;
        const hitKey = `rl:${name}:${key}`;
        const blockKey = `${hitKey}:blocked`;
        const blockedMs = await r.pttl(blockKey);
        if (blockedMs > 0) {
            return { totalHits: limit + 1, timeToExpire: Math.ceil(blockedMs / 1000), isBlocked: true, timeToBlockExpire: Math.ceil(blockedMs / 1000) };
        }
        const res = (await r.multi().incr(hitKey).pexpire(hitKey, ttl, 'NX').pttl(hitKey).exec());
        const hits = res[0][1];
        const pttl = res[2][1];
        const timeToExpire = Math.ceil(Math.max(pttl, 0) / 1000);
        if (hits > limit && blockDuration > 0) {
            await r.set(blockKey, '1', 'PX', blockDuration);
            return { totalHits: hits, timeToExpire, isBlocked: true, timeToBlockExpire: Math.ceil(blockDuration / 1000) };
        }
        return { totalHits: hits, timeToExpire, isBlocked: hits > limit, timeToBlockExpire: hits > limit ? timeToExpire : 0 };
    }
}
exports.RedisThrottlerStorage = RedisThrottlerStorage;
let AppThrottlerGuard = class AppThrottlerGuard extends throttler_1.ThrottlerGuard {
    async getTracker(req) {
        return req.ip ?? 'unknown';
    }
    async throwThrottlingException(_, detail) {
        throw new errors_1.AppError('RATE_LIMITED', { retryAfterSeconds: detail.timeToBlockExpire || detail.timeToExpire });
    }
};
exports.AppThrottlerGuard = AppThrottlerGuard;
exports.AppThrottlerGuard = AppThrottlerGuard = __decorate([
    (0, common_1.Injectable)()
], AppThrottlerGuard);
//# sourceMappingURL=throttler.js.map