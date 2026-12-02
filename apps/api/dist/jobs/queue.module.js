"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueModule = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const env_1 = require("../config/env");
const infra_module_1 = require("../infra/infra.module");
const job_registry_1 = require("./job-registry");
const queues_1 = require("./queues");
const queues_service_1 = require("./queues.service");
/** Queue producers + the handler registry. Both processes import it; only the worker adds processors. */
let QueueModule = class QueueModule {
};
exports.QueueModule = QueueModule;
exports.QueueModule = QueueModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            bullmq_1.BullModule.forRootAsync({ inject: [env_1.ENV], useFactory: (env) => ({ connection: (0, infra_module_1.redisOptions)(env.REDIS_URL) }) }),
            bullmq_1.BullModule.registerQueue(...queues_1.QUEUES.map((name) => ({ name }))),
        ],
        providers: [job_registry_1.JobRegistry, queues_service_1.QueuesService],
        exports: [job_registry_1.JobRegistry, queues_service_1.QueuesService, bullmq_1.BullModule],
    })
], QueueModule);
//# sourceMappingURL=queue.module.js.map