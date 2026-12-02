"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.API_PREFIX = void 0;
exports.configureApp = configureApp;
exports.openApiDocument = openApiDocument;
const swagger_1 = require("@nestjs/swagger");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const security_headers_1 = require("./common/security-headers");
const validation_1 = require("./common/validation");
exports.API_PREFIX = 'api/v1';
/** Everything main.ts and the API tests share, so tests run the real pipeline. */
function configureApp(app, env) {
    const http = app.getHttpAdapter().getInstance();
    http.set('trust proxy', env.TRUST_PROXY); // real client IP behind Caddy (number of proxy hops)
    http.disable('x-powered-by');
    app.useBodyParser('json', { limit: '1mb' }); // lesson bodies (Tiptap JSON)
    app.use((0, security_headers_1.securityHeaders)(env.WEB_ORIGIN));
    app.use((0, cookie_parser_1.default)());
    app.setGlobalPrefix(exports.API_PREFIX, { exclude: ['healthz', 'readyz'] });
    app.useGlobalPipes(validation_1.validationPipe);
    app.enableCors({ origin: env.WEB_ORIGIN, credentials: true });
    app.enableShutdownHooks();
}
function openApiDocument(app) {
    const config = new swagger_1.DocumentBuilder().setTitle('Shikhi API').setVersion('1').addBearerAuth().build();
    return swagger_1.SwaggerModule.createDocument(app, config);
}
//# sourceMappingURL=bootstrap.js.map