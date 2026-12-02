"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const node_fs_1 = require("node:fs");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
const bootstrap_1 = require("./bootstrap");
const nestjs_pino_1 = require("nestjs-pino");
const observability_1 = require("./common/observability");
const env_1 = require("./config/env");
const secrets_1 = require("./config/secrets");
// Local dev reads apps/api/.env; prod has no .env (SSM). Real env vars win over the file.
if ((0, node_fs_1.existsSync)('.env'))
    process.loadEnvFile();
async function main() {
    await (0, secrets_1.loadSecrets)(); // SSM Parameter Store in production (no-op without SSM_PATH)
    const env = (0, env_1.loadEnv)();
    (0, observability_1.initSentry)(env, 'api');
    const app = await core_1.NestFactory.create(app_module_1.AppModule.forRoot(env), { rawBody: true, bufferLogs: true });
    app.useLogger(app.get(nestjs_pino_1.Logger));
    (0, bootstrap_1.configureApp)(app, env);
    if (env.API_DOCS)
        swagger_1.SwaggerModule.setup('api/docs', app, (0, bootstrap_1.openApiDocument)(app)); // internal only (Arch §12)
    await app.listen(env.PORT);
}
void main();
//# sourceMappingURL=main.js.map