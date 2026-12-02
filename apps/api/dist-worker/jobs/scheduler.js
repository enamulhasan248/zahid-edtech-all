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
var Scheduler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Scheduler = void 0;
const common_1 = require("@nestjs/common");
const job_registry_1 = require("./job-registry");
const queues_1 = require("./queues");
const queues_service_1 = require("./queues.service");
/** Upserts every registered schedule under its fixed id (Arch §9 Schedule, Asia/Dhaka). */
let Scheduler = Scheduler_1 = class Scheduler {
    constructor(registry, queues) {
        this.registry = registry;
        this.queues = queues;
        this.log = new common_1.Logger(Scheduler_1.name);
    }
    async onApplicationBootstrap() {
        for (const s of this.registry.schedules) {
            const repeat = s.every ? { every: s.every } : { pattern: s.pattern, tz: queues_1.TIME_ZONE };
            await this.queues.get(s.queue).upsertJobScheduler(s.id, repeat, { name: s.id, opts: queues_1.QUEUE_DEFAULTS[s.queue] });
            this.log.log(`scheduled ${s.queue}:${s.id} ${s.every ? `every ${s.every} ms` : s.pattern}`);
        }
    }
};
exports.Scheduler = Scheduler;
exports.Scheduler = Scheduler = Scheduler_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [job_registry_1.JobRegistry,
        queues_service_1.QueuesService])
], Scheduler);
//# sourceMappingURL=scheduler.js.map