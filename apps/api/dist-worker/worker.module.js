"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var WorkerModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkerModule = void 0;
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
const infra_module_1 = require("./infra/infra.module");
const outbox_relay_1 = require("./jobs/outbox-relay");
const processors_1 = require("./jobs/processors");
const queue_module_1 = require("./jobs/queue.module");
const scheduler_1 = require("./jobs/scheduler");
const ports_module_1 = require("./ports/ports.module");
/** Worker process: same modules as the API, plus processors, the outbox relay and the schedule. No HTTP. */
let WorkerModule = WorkerModule_1 = class WorkerModule {
    static forRoot(env) {
        return {
            module: WorkerModule_1,
            imports: [infra_module_1.InfraModule.forRoot(env), ports_module_1.PortsModule, queue_module_1.QueueModule, ...app_module_1.DOMAIN_MODULES],
            providers: [...processors_1.PROCESSORS, outbox_relay_1.OutboxRelay, scheduler_1.Scheduler],
        };
    }
};
exports.WorkerModule = WorkerModule;
exports.WorkerModule = WorkerModule = WorkerModule_1 = __decorate([
    (0, common_1.Module)({})
], WorkerModule);
//# sourceMappingURL=worker.module.js.map