"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const node_fs_1 = require("node:fs");
const core_1 = require("@nestjs/core");
const nestjs_pino_1 = require("nestjs-pino");
const observability_1 = require("./common/observability");
const env_1 = require("./config/env");
const secrets_1 = require("./config/secrets");
const worker_module_1 = require("./worker.module");
// Local dev reads apps/api/.env; prod has no .env (SSM). Real env vars win over the file.
if ((0, node_fs_1.existsSync)('.env'))
    process.loadEnvFile();
async function main() {
    await (0, secrets_1.loadSecrets)();
    const env = (0, env_1.loadEnv)();
    (0, observability_1.initSentry)(env, 'worker');
    const app = await core_1.NestFactory.createApplicationContext(worker_module_1.WorkerModule.forRoot(env), { bufferLogs: true });
    app.useLogger(app.get(nestjs_pino_1.Logger));
    app.enableShutdownHooks();
}
void main();
//# sourceMappingURL=worker.js.map