"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ENV = exports.envSchema = void 0;
exports.loadEnv = loadEnv;
const zod_1 = require("zod");
const bool = zod_1.z.enum(['true', 'false', '1', '0']).transform((v) => v === 'true' || v === '1');
// Validated once at boot; a missing or malformed value stops the process (secrets come from SSM in prod).
exports.envSchema = zod_1.z.object({
    NODE_ENV: zod_1.z.enum(['development', 'test', 'production']).default('development'),
    PORT: zod_1.z.coerce.number().int().default(4000),
    DATABASE_URL: zod_1.z.string().startsWith('mysql://'),
    DB_POOL: zod_1.z.coerce.number().int().min(1).default(10),
    REDIS_URL: zod_1.z.string().startsWith('redis://'),
    JWT_ACCESS_SECRET: zod_1.z.string().min(32),
    JWT_ACCESS_TTL_SECONDS: zod_1.z.coerce.number().int().default(900),
    REFRESH_TTL_DAYS: zod_1.z.coerce.number().int().default(30),
    /** Two tabs refreshing at once: a just-rotated token is accepted for this long (not treated as theft). */
    REFRESH_REUSE_GRACE_MS: zod_1.z.coerce.number().int().min(0).default(10_000),
    WEB_ORIGIN: zod_1.z.url(),
    API_PUBLIC_URL: zod_1.z.url(),
    WEB_REVALIDATE_URL: zod_1.z.url().optional(),
    WEB_REVALIDATE_SECRET: zod_1.z.string().optional(),
    TRUST_PROXY: zod_1.z.coerce.number().int().min(0).default(0),
    S3_ENDPOINT: zod_1.z.url().optional(),
    S3_REGION: zod_1.z.string().default('ap-south-1'),
    S3_BUCKET: zod_1.z.string(),
    S3_ACCESS_KEY_ID: zod_1.z.string().optional(),
    S3_SECRET_ACCESS_KEY: zod_1.z.string().optional(),
    S3_FORCE_PATH_STYLE: bool.default(false),
    VIDEO_PROVIDER: zod_1.z.enum(['stub']).default('stub'), // bunny | cloudflare adapters: Arch §12 Q1
    VIDEO_WEBHOOK_SECRET: zod_1.z.string().min(8),
    MAIL_TRANSPORT: zod_1.z.enum(['smtp']).default('smtp'), // ses | resend: Arch §12 Q2
    SMTP_URL: zod_1.z.string().default('smtp://127.0.0.1:1025'),
    MAIL_FROM: zod_1.z.string(),
    PAYMENT_GATEWAY: zod_1.z.enum(['stub']).default('stub'), // sslcommerz adapter later (D-038)
    IP_HASH_SECRET: zod_1.z.string().min(8),
    API_DOCS: bool.default(false),
    SENTRY_DSN: zod_1.z.string().optional(),
    LOG_LEVEL: zod_1.z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
    /** db.backup target (separate bucket, Object Lock in prod); unset = job skipped. */
    BACKUP_BUCKET: zod_1.z.string().optional(),
    MYSQLDUMP_PATH: zod_1.z.string().default('mysqldump'),
});
exports.ENV = Symbol('ENV');
function loadEnv(source = process.env) {
    const r = exports.envSchema.safeParse(source);
    if (!r.success) {
        // Names only: values may be secrets.
        const bad = r.error.issues.map((i) => i.path.join('.')).join(', ');
        throw new Error(`Invalid environment: ${bad}`);
    }
    return r.data;
}
//# sourceMappingURL=env.js.map