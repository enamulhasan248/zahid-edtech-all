"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Writes openapi.json (DoD: spec regenerated and compared with api-contract.md). Run: pnpm build && pnpm openapi
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const node_fs_1 = require("node:fs");
const app_module_1 = require("./app.module");
const bootstrap_1 = require("./bootstrap");
const env_1 = require("./config/env");
async function main() {
    const env = (0, env_1.loadEnv)();
    const app = await core_1.NestFactory.create(app_module_1.AppModule.forRoot(env), { logger: false, rawBody: true });
    (0, bootstrap_1.configureApp)(app, env);
    (0, node_fs_1.writeFileSync)('openapi.json', JSON.stringify((0, bootstrap_1.openApiDocument)(app), null, 2) + '\n');
    await app.close();
}
void main();
//# sourceMappingURL=openapi.js.map