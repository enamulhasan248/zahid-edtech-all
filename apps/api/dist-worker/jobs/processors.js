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
exports.PROCESSORS = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const observability_1 = require("../common/observability");
const job_registry_1 = require("./job-registry");
const queues_1 = require("./queues");
function processorFor(queue) {
    let QueueProcessor = class QueueProcessor extends bullmq_1.WorkerHost {
        constructor(registry) {
            super();
            this.registry = registry;
            this.log = new common_1.Logger(`queue:${queue}`);
        }
        process(job) {
            return this.registry.dispatch(queue, job);
        }
        onFailed(job, err) {
            if (!job)
                return;
            const final = job.attemptsMade >= (job.opts.attempts ?? 1);
            // Final failures stay in the failed set (dead-letter list, admin retry) and alert Sentry.
            if (final) {
                this.log.error(`dead-letter ${job.name} id=${job.id}: ${err.message}`);
                (0, observability_1.reportError)(err, { queue, job: job.name, jobId: job.id });
            }
            else
                this.log.warn(`retry ${job.name} id=${job.id} attempt ${job.attemptsMade}: ${err.message}`);
        }
    };
    __decorate([
        (0, bullmq_1.OnWorkerEvent)('failed'),
        __metadata("design:type", Function),
        __metadata("design:paramtypes", [Object, Error]),
        __metadata("design:returntype", void 0)
    ], QueueProcessor.prototype, "onFailed", null);
    QueueProcessor = __decorate([
        (0, bullmq_1.Processor)(queue),
        __param(0, (0, common_1.Inject)(job_registry_1.JobRegistry)),
        __metadata("design:paramtypes", [job_registry_1.JobRegistry])
    ], QueueProcessor);
    return QueueProcessor;
}
exports.PROCESSORS = queues_1.QUEUES.map(processorFor);
//# sourceMappingURL=processors.js.map