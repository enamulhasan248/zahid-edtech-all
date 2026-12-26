# Backend spec (condensed) — full: Arch §3–4, §6–9, §12; DB doc
NestJS 11 modular monolith. One codebase, one image: `apps/api/src/main.ts` (HTTP) + `src/worker.ts` (BullMQ + schedule). Endpoints → `api-contract.md`; codes → `error-codes.md`; DB objects → `db-summary.md`.

## Modules (Arch §4) — a module reads another's data only via its exported service
| Module | Owns tables | Req IDs |
|---|---|---|
| auth | auth_sessions, verification_tokens, auth_events | V-05, S-01, T-01, X-07 (verify/reset) |
| users | users | A-01, A-02, S-01 (profile) |
| courses | courses, course_teachers, course_slug_redirects | T-02, CA-01, CA-02, CA-03 (price), A-03, V-01, V-02 |
| content | content_nodes, content_revisions, content_revision_attachments | T-03, T-04, T-06, T-07, T-08, V-03 |
| media | media_assets, media_access_logs | T-04, S-04, X-03 |
| quizzes | quizzes, quiz_questions, quiz_options, quiz_attempts, quiz_attempt_answers | T-05, S-05 |
| learning | enrollments, lesson_progress | S-03, S-06, T-09, A-04 |
| commerce | orders, coupons, coupon_redemptions, order_number_counters | S-02, S-07, CA-03, A-06 (coupons) |
| payments | payments, payment_gateway_events, refunds | X-01, X-02, A-05, A-06 (refunds) |
| payouts | course_revenue_shares, teacher_earnings, teacher_payouts; reads transaction_logs | A-08 |
| analytics | analytics_events, search_logs, ad_spend, analytics_daily_source/_course, attribution_touches | A-07, #1–#12, X-06 |
| notifications | notification_logs, notification_suppressions, outbox_events | X-07, X-11 |
| audit | audit_logs (read only) | CA-04, X-08 |
| settings | platform_settings | admin policy values (W3-22) |
Code: `apps/api/src/{config,infra,common,ports,health,jobs,modules}`; `main.ts` / `worker.ts`; domain modules listed in `DOMAIN_MODULES` (`app.module.ts`). Tests: unit `src/**/*.spec.ts`, API `test/*.api.ts` (helpers: `createTestApp`, `personas`, `expectMatrix`).

## Layering (Arch §4)
Controller (HTTP, DTO, guards, OpenAPI; no Prisma) → Service (use case; opens `withAudit()` for every write) → Repository (thin Prisma; raw SQL only for `CALL sp_*` and `fn_*`/views) → Ports.
- `withAudit(prisma, ctx, fn, {action, reason})` is the only write path; jobs use `withSystem(prisma, job, fn)`. Ctx = actor id, role, requestId, ip, userAgent, source (`api` / `job:<name>`).
- Lint rule: no bare `prisma.<model>.create|update|delete|upsert` outside `withAudit` callbacks.
- DB is final authority (Arch §1 #1): API pre-validates for friendly errors, never as the only check.
- Never trust client `status`, totals, prices; DTO whitelist forbids them.
- Side effects → `outbox_events` in the same tx. Every job idempotent.

## Ports (Arch §4, §1 #6) — stub/sandbox adapter now, real adapter by env
| Port | Methods (minimum) | Adapters |
|---|---|---|
| `ObjectStorage` | presignPost, presignGet (5 min), head, delete, ping, ensureBucket | S3 (SeaweedFS locally, D-040) |
| `VideoProvider` | createUpload, afterUpload, playback (2 h), verifyWebhook, parseWebhook | `stub` = private S3, READY at once, HMAC webhook; Bunny / Cloudflare slot (Q1) |
| `MessageChannel` | send({to, subject, text, html}) → providerMessageId; `MessageChannels.get('EMAIL'\|'SMS')` | SMTP→Mailpit locally; SES/Resend slot (Q2); no SMS adapter (X-11) |
| `PaymentGateway` | initSession, validate, queryTransaction, verifySignature, refund, refundStatus | stub (D-038); SSLCommerz adapter later |

## Request pipeline (Arch §4, exact order)
1. Caddy (prod): TLS, headers, body limit.
2. Middleware: `x-request-id` (accept or generate uuid), locale (`x-locale` / cookie / Accept-Language → en|bn), real IP (trusted proxy only).
3. `ThrottlerGuard` on Redis (tight: login, register, forgot, reset, coupons/check, analytics).
4. `JwtAuthGuard` global; `@Public()` opts out.
5. `RolesGuard` (`@Roles(...)`) then `CourseRoleGuard` (`@CourseRole('TEACHER'|'COURSE_ADMIN')` on `:courseId` / resolved from node/quiz id). Course-role lookups cached in Redis 60 s, busted on `course_teachers` change.
6. `ValidationPipe({ whitelist, forbidNonWhitelisted, transform })` → 422 `VALIDATION_FAILED` `{fields:{f:code}}`.
7. Controller → service → `withAudit()`.
8. Global exception filter → `{ code, message, details, requestId }`.
Authz failure on a hidden area answers 404 `NOT_FOUND`, never 403 (D-011). Ownership checks in services.

## Error mapping (Arch §4 Errors)
- DB `SIGNAL 45000` `"CODE: detail"` → `mapDbError()` parses code; HTTP status from the single table in `packages/shared` (`error-codes.md`). Duplicate key → 409, CHECK → 422, unknown → 500 `INTERNAL_ERROR` + Sentry.
- API codes (`UNAUTHORIZED`, `STALE_WRITE` …) thrown as `AppError(code, details?)`; same table gives status.
- `message` = English detail for logs/devs; the web translates `errors.<CODE>`.

## Auth (Arch §6)
argon2id (64 MB, t=3), min 10 chars + common-password list · access JWT 15 min {sub, role, sid} · refresh 256-bit random, 30 d, cookie `httpOnly; Secure; SameSite=Lax; Path=/api/v1/auth`, DB stores sha256 only · rotation in `family_id`; reused revoked token → revoke family + `TOKEN_REUSE_DETECTED` · refresh accepted only with header `x-requested-with: shikhi-web` (CSRF) · lockout from `platform_settings` (5 / 15 min) · verify link signed, single-use, 24 h · teacher temp password `must_change_password`, 72 h.

## Worker (Arch §9)
- Outbox relay (in-process loop in the worker, `jobs/outbox-relay.ts`) every 2 s: `SELECT … FROM outbox_events WHERE status='PENDING' AND available_at<=now ORDER BY id LIMIT 100 FOR UPDATE SKIP LOCKED` → `queue.add(…, {jobId: outboxId})` → `PUBLISHED`. Redis down → rows wait.
- Outbox events: DB writes `ORDER_PAID`, `REFUND_COMPLETED`, `PAYMENT_NEEDS_REVIEW`; API writes `USER_REGISTERED`, `PASSWORD_RESET_REQUESTED`, `COURSE_PUBLISHED`, `TEACHER_CREATED`, `EMAIL_VERIFICATION_REQUESTED`.

| Queue | Jobs | Retries |
|---|---|---|
| email | verification, reset, welcome-teacher, receipt, refund notice, admin alerts (dedupe `notification_logs.dedupe_key`, skip suppressed) | 5, exp from 30 s |
| payments | validate IPN, reconcile stale, refund request / status | 6, exp from 1 min |
| media | provider webhook → READY/FAILED, duration/page count | 3 |
| analytics | daily rollup, ledger reconcile | 3 |
| maintenance | orders.expire, logs.purge, media.cleanup, coupon drift | 3 |
| meta | ORDER_PAID, USER_REGISTERED, CONTACT_RECEIVED → Meta Conversions API (D-060) | 8 |
Past retries → dead-letter list (BullMQ failed set) + Sentry; admin list + retry endpoint.

| Schedule (Asia/Dhaka, fixed jobIds) | When |
|---|---|
| outbox.relay | every 2 s |
| orders.expire (`v_orders_to_expire` → EXPIRED) | every 1 min |
| payments.reconcile (`v_stale_pending_payments` → query API → IPN handler) | every 5 min |
| media.cleanup (PENDING_UPLOAD/FAILED > 24 h) | hourly |
| analytics.rollup (yesterday + 2 days back, upsert) | 00:30 |
| ledger.reconcile (`v_ledger_reconciliation`, `v_coupon_counter_drift`) | 01:00 |
| db.backup (mysqldump → gzip → S3) | 02:00 |
| logs.purge (`@app_allow_log_purge=1`: auth_events, media_access_logs > 12 mo; analytics_events > 13 mo) | 03:00 Sun |

## Observability + hardening (BE-6.1)
- pino JSON (nestjs-pino): one line per request with `requestId`, `userId`; redaction list `common/observability.ts REDACT`; health checks not logged. `LOG_LEVEL`.
- Sentry when `SENTRY_DSN`: unexpected API errors (filter) + dead-lettered jobs (processors).
- Security headers middleware (`common/security-headers.ts`); HSTS + TLS by Caddy.
- Secrets: `SSM_PATH` → SSM Parameter Store loaded before env validation (`config/secrets.ts`).
- `test/permissions.api.ts` walks every OpenAPI route: anon → 401 (secured), student → 404 (`/admin`), no 5xx.

## Caching (Arch §8)
Public outline Redis 10 min, key `outline:<courseId>`; busted + web `revalidateTag('course:<id>')` on publish / price / unpublish / node change. Role cache 60 s. Signed media URLs never cached. Idempotency keys 24 h.

## Config / env
Validated at boot (zod, `apps/api/src/config/env.ts`; template `apps/api/.env.example`). Adapters chosen by `VIDEO_PROVIDER`, `MAIL_TRANSPORT`, `PAYMENT_GATEWAY` (all stub/smtp now). Prod values from SSM Parameter Store at container start. Never logged.
