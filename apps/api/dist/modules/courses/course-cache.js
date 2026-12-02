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
var CourseCache_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CourseCache = exports.outlineKey = void 0;
const common_1 = require("@nestjs/common");
const env_1 = require("../../config/env");
const redis_1 = require("../../infra/redis");
const job_registry_1 = require("../../jobs/job-registry");
const outbox_1 = require("../notifications/outbox");
const outlineKey = (courseId) => `outline:${courseId}`;
exports.outlineKey = outlineKey;
/**
 * Public caches of a course (Arch §8): Redis outline (10 min) and the web's ISR tags `course:<id>` + `catalog`.
 * `changed()` runs inside the write's transaction (outbox), so the web is told even if the API dies right after.
 */
let CourseCache = CourseCache_1 = class CourseCache {
    constructor(redis, registry, env) {
        this.redis = redis;
        this.registry = registry;
        this.env = env;
        this.log = new common_1.Logger(CourseCache_1.name);
    }
    onModuleInit() {
        const run = (j) => this.purge(j.data.aggregateId);
        this.registry.handle('maintenance', 'COURSE_CHANGED', run);
        this.registry.handle('maintenance', 'COURSE_PUBLISHED', run);
    }
    changed(tx, courseId, eventType = 'COURSE_CHANGED') {
        return (0, outbox_1.enqueue)(tx, { eventType, aggregateType: 'course', aggregateId: courseId });
    }
    /** Right after commit in the API, so its own next read is fresh; the job repeats it and tells the web. */
    async dropOutline(courseId) {
        await this.redis.client.del((0, exports.outlineKey)(courseId)).catch((e) => this.log.warn(`outline cache: ${e}`));
    }
    async purge(courseId) {
        await this.dropOutline(courseId);
        if (!this.env.WEB_REVALIDATE_URL || !this.env.WEB_REVALIDATE_SECRET)
            return 'no-web-hook';
        const res = await fetch(this.env.WEB_REVALIDATE_URL, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-revalidate-secret': this.env.WEB_REVALIDATE_SECRET },
            body: JSON.stringify({ tags: [`course:${courseId}`, 'catalog'] }),
            signal: AbortSignal.timeout(5000),
        });
        if (!res.ok)
            throw new Error(`web revalidate ${res.status}`); // retried by the queue
        return 'revalidated';
    }
};
exports.CourseCache = CourseCache;
exports.CourseCache = CourseCache = CourseCache_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [redis_1.RedisService,
        job_registry_1.JobRegistry, Object])
], CourseCache);
//# sourceMappingURL=course-cache.js.map