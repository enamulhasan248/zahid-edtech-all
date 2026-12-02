"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobRegistry = void 0;
const common_1 = require("@nestjs/common");
/**
 * Modules register their job handlers and schedules here (onModuleInit); processors dispatch by job name.
 * Every handler must be safe to run twice.
 */
let JobRegistry = class JobRegistry {
    constructor() {
        this.handlers = new Map();
        this.schedules = [];
    }
    handle(queue, name, fn) {
        const k = `${queue}:${name}`;
        if (this.handlers.has(k))
            throw new Error(`duplicate job handler ${k}`);
        this.handlers.set(k, fn);
    }
    /** A scheduled job: its handler is registered under the schedule id as job name. */
    schedule(s, fn) {
        this.handle(s.queue, s.id, fn);
        this.schedules.push(s);
    }
    dispatch(queue, job) {
        const fn = this.handlers.get(`${queue}:${job.name}`);
        if (!fn)
            throw new Error(`no handler for ${queue}:${job.name}`);
        return fn(job);
    }
};
exports.JobRegistry = JobRegistry;
exports.JobRegistry = JobRegistry = __decorate([
    (0, common_1.Injectable)()
], JobRegistry);
//# sourceMappingURL=job-registry.js.map