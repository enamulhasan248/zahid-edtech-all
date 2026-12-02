"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.REDACT = void 0;
exports.initSentry = initSentry;
exports.reportError = reportError;
exports.loggerParams = loggerParams;
const Sentry = __importStar(require("@sentry/node"));
let sentryOn = false;
/** Sentry for api + worker when SENTRY_DSN is set (Arch §11); a no-op otherwise. */
function initSentry(env, process) {
    if (!env.SENTRY_DSN || sentryOn)
        return;
    Sentry.init({ dsn: env.SENTRY_DSN, environment: env.NODE_ENV, serverName: process, sendDefaultPii: false, tracesSampleRate: 0 });
    sentryOn = true;
}
/** Unexpected errors and dead-lettered jobs. Never pass request bodies (they may hold passwords or tokens). */
function reportError(e, context) {
    if (sentryOn)
        Sentry.captureException(e, { tags: Object.fromEntries(Object.entries(context).filter(([, v]) => v != null).map(([k, v]) => [k, String(v)])) });
}
/** Keys whose values never reach a log line (Arch §6 Personal data). */
exports.REDACT = [
    'req.headers.authorization', 'req.headers.cookie', 'req.headers["idempotency-key"]', 'res.headers["set-cookie"]',
    '*.password', '*.newPassword', '*.currentPassword', '*.token', '*.accessToken', '*.refreshToken', '*.tempPassword', '*.store_passwd',
];
/** pino JSON logs: one line per request with requestId and userId; quiet in tests. */
function loggerParams(env) {
    return {
        pinoHttp: {
            level: env.LOG_LEVEL,
            redact: { paths: exports.REDACT, censor: '[REDACTED]' },
            customProps: (req) => {
                const r = req;
                return { requestId: r.requestId, userId: r.user?.id };
            },
            // Query strings can carry ids, never secrets (tokens travel in bodies / headers); drop them anyway.
            serializers: { req: (req) => ({ method: req.method, url: req.url?.split('?')[0] }) },
            autoLogging: { ignore: (req) => req.url === '/healthz' || req.url === '/readyz' },
        },
    };
}
//# sourceMappingURL=observability.js.map