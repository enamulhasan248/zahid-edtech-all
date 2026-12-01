# EdTech Platform — System Architecture (Phase 1)

Nov 1, 2026&#32;

## 1. Overview

Phase 1 runs as a **modular monolith**: one NestJS API, one background worker built from the same code, and one Next.js web app. They share a MySQL 8 database, a Redis instance and a private S3 bucket, all in one AWS region (ap-south-1, Mumbai, the closest to Bangladesh). At up to 50 students and 5 courses, one small server plus managed MySQL carries the load many times over. The design spends its effort on correctness of money, access and audit, not on scale.

**Scope:** every requirement in the v1.1 documentation (V, S, T, CA, A, X and the 12 analytics metrics), on the MySQL schema already designed for this project (41 tables, triggers for money and access rules, transaction log, audit log).

### Architecture principles

1. **The database guards money and access.** Rules that must never break (no access without a confirmed payment, no refund above what was paid, coupon limits) are enforced by MySQL triggers, so an API bug cannot break them. The API still validates first, to give friendly errors.
2. **One deployable, clear modules.** NestJS modules own their tables and talk through services, not each other's repositories. A module can move to its own service later without a rewrite.
3. **Nothing important happens only in memory.** Every side effect that must happen (receipt email, analytics rollup) is written to `outbox_events` in the same transaction and delivered by the worker, so a Redis or email outage delays it but never loses it.
4. **Private by default.** Video, PDFs and attachments are never public. Each file request checks access and gets a short-lived signed URL (X-03).
5. **Bangla and English everywhere.** Locale lives in the URL (`/bn`, `/en`), in `users.preferred_locale` for emails, and in `courses.language` for content (X-10).
6. **Swap points are interfaces.** Video host, email provider, SMS (later) and payment gateway sit behind ports, so open decisions don't block the build.

### Key decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Shape | Modular monolith (API + worker + web) | Team size and load; fewer moving parts to deploy by 30 Nov 2026 |
| API style | REST + OpenAPI, versioned `/api/v1` | Spec choice; typed client generated for the web app |
| Rendering | Next.js App Router: static/ISR for public pages, client components for app screens | Fast, indexable course pages for ad traffic |
| Auth | Short-lived JWT access token + rotating refresh token in an httpOnly cookie | Spec choice; reuse detection through `auth_sessions.family_id` |
| Database | MySQL 8.4 on Amazon RDS, Prisma 7 | Spec decision #6 |
| Files | S3 private bucket, presigned upload and download | Spec decision #6 |
| Video | `VideoProvider` port, Bunny Stream or Cloudflare Stream adapter | Still undecided in the spec |
| Jobs | BullMQ on Redis, plus the DB outbox | Spec choice; outbox makes it loss-proof |
| Hosting | One EC2 instance (Docker Compose behind Caddy) + RDS + S3 + SES | Smallest setup that meets X-09 |

## 2. System context and containers

Three processes from one codebase (web, api, worker) run on one EC2 instance behind Caddy; MySQL and files live in managed AWS services, and the browser goes straight to SSLCommerz to pay and straight to S3 or the video host for files.

&#91;embedded content: system context and containers · 3 processes, 5 managed services\]

The api is the only process that writes business data; the worker writes only through the same services and the outbox. The api talks to SSLCommerz both ways (session create, IPN, validation), asks the video host for signed playback tokens, and the worker sends email through SES.

| Container | Runs | Talks to |
| --- | --- | --- |
| `web` | Next.js server (SSR, ISR), static assets | api (server-side fetches), browser |
| `api` | NestJS HTTP | MySQL, Redis, S3, SSLCommerz, video host |
| `worker` | NestJS with BullMQ processors and the schedule | MySQL, Redis, SES, SSLCommerz, S3 |
| `redis` | Redis 7 with AOF persistence | api, worker |
| `caddy` | Reverse proxy, TLS | web, api |

## 3. Repository and code structure

One pnpm + Turborepo monorepo builds three deployables (web, api, worker) from two apps; shared types and the Prisma client live in packages so the frontend and backend never drift.

```
edtech/
├── apps/
│   ├── web/                  Next.js 16 (App Router), Tailwind, next-intl
│   │   ├── app/[locale]/     (public) catalog, course page, preview, auth
│   │   │                     (learn) player, quizzes, progress, orders
│   │   │                     (studio) course builder for teachers
│   │   │                     (admin) users, orders, refunds, analytics
│   │   ├── messages/         en.json, bn.json
│   │   └── lib/api/          generated OpenAPI client + TanStack Query hooks
│   └── api/                  NestJS 11
│       ├── src/main.ts       HTTP entry (API process)
│       ├── src/worker.ts     BullMQ entry (worker process, same code)
│       └── src/modules/      one folder per module (section 4)
├── packages/
│   ├── db/                   prisma/schema.prisma, sql/001_rules.sql,
│   │                         sql/002_audit_triggers.sql, withAudit(), tests
│   ├── shared/               Zod schemas, enums, error codes, DTO types
│   ├── emails/               React Email templates, en + bn
│   └── config/               eslint, tsconfig, tailwind preset
├── infra/                    docker-compose.prod.yml, Caddyfile, backup scripts
└── .github/workflows/        ci.yml, deploy.yml
```

- **`packages/db`** is the database design delivered earlier, unchanged: migrations, the generated audit triggers, the edge-case test suite and the `withAudit()` helper.
- **`packages/shared`** holds the error-code list (`ALREADY_ENROLLED`, `COUPON_EXHAUSTED` …) so the web app shows translated messages for exactly the codes the database raises.
- **API and worker** are one Docker image started with two commands, so a queue processor always runs the same code as the API that enqueued the job.

## 4. Backend design (NestJS API)

The API is split into 14 modules, each owning a slice of the schema; a module reads another module's data only through that module's exported service.

| Module | Owns tables | Requirements |
| --- | --- | --- |
| `auth` | auth\_sessions, verification\_tokens, auth\_events | V-05, S-01, T-01 |
| `users` | users | A-01, A-02 |
| `courses` | courses, course\_teachers, course\_slug\_redirects | T-02, CA-01, CA-02, CA-03 (price), A-03 |
| `content` | content\_nodes, content\_revisions, content\_revision\_attachments | T-03, T-04, T-06, T-07, T-08 |
| `media` | media\_assets, media\_access\_logs | T-04, S-04, X-03 |
| `quizzes` | quizzes, quiz\_questions, quiz\_options, quiz\_attempts, quiz\_attempt\_answers | T-05, S-05 |
| `learning` | enrollments, lesson\_progress | S-03, S-06, T-09, A-04 |
| `commerce` | orders, coupons, coupon\_redemptions | S-02, S-07, CA-03, A-06 |
| `payments` | payments, payment\_gateway\_events, refunds | X-01, X-02, A-05, A-06 |
| `payouts` | course\_revenue\_shares, teacher\_earnings, teacher\_payouts, transaction\_logs (read) | A-08 |
| `analytics` | analytics\_events, search\_logs, ad\_spend, rollup tables, attribution\_touches | 3.6, X-06 |
| `notifications` | notification\_logs, notification\_suppressions, outbox\_events | X-07, X-11 |
| `audit` | audit\_logs (read only) | CA-04, X-08 |
| `settings` | platform\_settings | admin policy values |

### Layering inside a module

1. **Controller** — HTTP only: route, DTO validation (class-validator), guards, OpenAPI decorators. No Prisma calls.
2. **Service** — the use case. Opens one transaction through `withAudit()` for every write, so MySQL knows the actor, request id, IP and reason.
3. **Repository** — thin Prisma queries; raw SQL only for the stored procedures (`sp_publish_lesson`, `sp_soft_delete_node`, `sp_restore_node`) and the read helpers (`fn_can_access_node`, `fn_course_progress`).
4. **Ports** — interfaces for the outside world: `PaymentGateway` (SSLCommerz), `VideoProvider` (Bunny / Cloudflare), `ObjectStorage` (S3), `MessageChannel` (email now, SMS later, X-11).

### Request pipeline

Every request passes the same chain, in this order:

1. **Caddy** — TLS, HTTP/2, security headers, request-size limit (uploads never pass through the API; they go to S3 directly).
2. **Middleware** — request id (`x-request-id`), locale from header or cookie, real client IP.
3. **Rate limiter** (`@nestjs/throttler` on Redis) — tight limits on login, signup, reset and coupon-check routes.
4. **`JwtAuthGuard`** — verifies the access token; public routes are marked `@Public()`.
5. **`RolesGuard` + `CourseRoleGuard`** — platform role, then course role for routes with `:courseId` (section 6).
6. **ValidationPipe** — whitelist + forbid unknown fields, so a client can't send `status` or `totalAmount`.
7. **Controller → service → `withAudit()` transaction.**
8. **Exception filter** — maps errors to one JSON shape `{ code, message, details, requestId }`.

### Errors

Database rules raise `SQLSTATE 45000` with messages like `COUPON_EXHAUSTED: …`. The global filter (`mapDbError()` from the database design) turns the code into an HTTP status (409, 422, 403 …) and keeps the code, which the web app translates through `packages/shared`. Duplicate-key errors become 409, CHECK violations 422, anything unknown 500 and goes to Sentry.

**API-level error codes.** Besides the database codes, the API raises these codes itself. The web app already translates them (`apps/web/lib/api/error-codes.ts`, to move to `packages/shared`), so the API must use exactly these names and statuses.

| Code | HTTP | When | `details` |
|---|---|---|---|
| `VALIDATION_FAILED` | 422 | ValidationPipe rejects the body or query | `{ fields: { <field>: <code> } }` |
| `UNAUTHORIZED` | 401 | No or invalid access token (web app then refreshes once) | — |
| `NOT_FOUND` | 404 | Missing resource, or one the caller may not see (hidden areas never answer 403) | — |
| `STALE_WRITE` | 409 | Optimistic lock failed (see Concurrency) | — |
| `RATE_LIMITED` | 429 | Throttler limit hit | — |
| `INVALID_CREDENTIALS` | 401 | Wrong email or password at login; never says which | — |
| `ACCOUNT_LOCKED` | 423 | Too many failed logins (5 tries → 15 min) | `{ lockedUntil }` (ISO date) |
| `ACCOUNT_SUSPENDED` | 403 | Login by a suspended user | — |
| `EMAIL_TAKEN` | 409 | Sign-up or email change to an email already in use | — |
| `TEMP_PASSWORD_EXPIRED` | 403 | Teacher logs in with an expired temporary password | — |
| `INTERNAL_ERROR` | 500 | Anything unexpected; also sent to Sentry | — |

`NETWORK_ERROR` is web-only (no response reached the browser); the API never sends it. Auth routes also reuse the database codes `USER_NOT_ACTIVE` (403), `SESSION_EXPIRED` and `SESSION_REVOKED` (401).

### Concurrency

- **Optimistic locking** on courses, nodes and drafts: `UPDATE … WHERE lock_version = n`; zero rows updated → 409 `STALE_WRITE`, and the builder asks the teacher to reload.
- **Idempotency** on payment-starting and refund routes: an `Idempotency-Key` header cached in Redis for 24 h, so a double click returns the first response.
- Races the database already settles (last coupon use, double "Buy", double "Start quiz") need no extra locking in the API.

## 5. Frontend design (Next.js web)

Public pages that ad traffic lands on are rendered on the server and cached; everything behind login is a client-rendered app that talks to the API with TanStack Query.

| Area | Routes (under `/[locale]`) | Rendering | Data |
| --- | --- | --- | --- |
| Catalog, course page, outline | `/`, `/courses`, `/courses/[slug]` | Static + ISR, revalidated on demand when a course is published | Server fetch from public API endpoints |
| Free preview lesson | `/courses/[slug]/preview/[nodeId]` | Server-rendered, no cache for media URLs | Signed URL fetched per view |
| Search | `/search?q=` | Server-rendered | Logged to `search_logs` (#12) |
| Auth | `/login`, `/register`, `/verify`, `/reset`, `/first-login` | Client | Forms: React Hook Form + Zod |
| Learning | `/learn/[slug]`, `/learn/[slug]/[nodeId]` | Client | Player, progress beacons, quizzes |
| Account | `/account`, `/account/orders` | Client | Profile, order history (S-07) |
| Checkout | `/checkout/[slug]`, `/checkout/result` | Client | Creates the order, redirects to SSLCommerz |
| Studio | `/studio/courses/[id]/…` | Client | Course builder, uploads, coupons, history |
| Admin | `/admin/…` | Client | Users, orders, refunds, payouts, analytics |

### Cross-cutting choices

- **i18n (X-10):** `next-intl` with `messages/en.json` and `messages/bn.json`; locale in the URL so shared and ad links keep their language; Noto Sans Bengali through `next/font`; dates in Asia/Dhaka; amounts shown as `৳ 1,000` / `BDT 1,000` by locale.
- **Auth on the client:** the access token lives in memory only; the refresh token is an httpOnly, Secure, SameSite=Lax cookie scoped to `/api/v1/auth`. A 401 triggers one silent refresh, then a retry.
- **Attribution (X-06):** a small script on public pages sets a first-party `anon_id` cookie and sends the UTM parameters, click ids and referrer of the first visit to `POST /analytics/touch`. Signup sends `anon_id`, so the API links the touches to the new user.
- **Time on page (#2):** a `page_view` event on load and a `page_leave` event with `engaged_ms` (visible-tab time only) via `navigator.sendBeacon`.
- **Lesson player:** text renders Tiptap JSON read-only; PDF uses `react-pdf` from a signed URL; video uses the provider's player (Bunny / Cloudflare) with a signed token; progress is saved every 15 s and on leave, and the API keeps the highest value.
- **Course builder (T-03):** tree with drag and drop (`dnd-kit`); a drop sends one `PATCH` with a new fractional `sortKey` from the `fractional-indexing` package; edits autosave to the draft revision with `lockVersion`; "Publish" calls the publish endpoint.
- **Uploads (T-04):** the browser asks the API for a presigned S3 POST (or a provider upload URL for video), uploads directly with a progress bar, then confirms; the API never streams file bytes.
- **Accessibility and responsiveness (X-05):** headless components (Radix UI) for keyboard and screen-reader support; Tailwind breakpoints for phone, tablet and desktop; Playwright runs every key flow at phone and desktop widths.

## 6. Security

Access is decided on the server at three levels (platform role, course role, enrollment), and the database re-checks the ones that involve money or paid content.

### Authentication

| Item | Design |
| --- | --- |
| Passwords | argon2id (memory 64 MB, 3 iterations); minimum 10 characters; checked against a common-password list |
| Access token | JWT, 15 min, signed with a key held only by the API; carries user id, role, session id |
| Refresh token | 256-bit random value, 30 days, httpOnly Secure cookie; only its sha256 is stored (`auth_sessions.token_hash`) |
| Rotation | Every refresh issues a new token in the same `family_id` and revokes the old one; a revoked token presented again revokes the whole family and logs `TOKEN_REUSE_DETECTED` |
| Lockout | 5 failures → 15 min lock (`platform_settings`), logged in `auth_events` |
| Email verification (V-05) | Signed single-use link, 24 h; required before buying (DB rule `EMAIL_NOT_VERIFIED`) |
| Teacher accounts (T-01) | Created by the admin with a temporary password, `must_change_password = 1`, expires in 72 h |
| Suspension (A-02) | A DB trigger revokes all sessions at once; the next refresh fails |

### Authorization (X-04)

| Check | Where | Example |
| --- | --- | --- |
| Platform role | `RolesGuard` | `@Roles('PLATFORM_ADMIN')` on `/admin/*` |
| Course role | `CourseRoleGuard` reads `course_teachers` and `courses.course_admin_id` | Only the course admin may add teachers, set price, create coupons, delete the course (CA-01 to CA-03) |
| Content access | `fn_can_access_node(user, node)` in MySQL | Enrolled, free preview, course teacher or platform admin |
| Ownership | Service layer | A student reads only their own orders and attempts |
| Money and grants | DB triggers | Manual grants, payouts and adjustments only by a platform admin |

A teacher's role guard result is cached in Redis for 60 s and cleared when `course_teachers` changes, so removing a teacher takes effect at once.

### Media protection (X-03)

- The S3 bucket blocks all public access; only thumbnails and avatars are served through a separate public-read prefix (images only, DB CHECK).
- `GET /media/:id/url` runs `fn_can_access_node`, writes `media_access_logs`, and returns an S3 presigned GET (5 min) or a provider signed playback token (2 h, bound to the video id; IP-bound if the provider supports it).
- `v_possible_account_sharing` flags accounts streaming from more than 5 IPs a week. DRM stays a later option (risk table).

### Payments

- The browser never reports a payment outcome. Only the IPN and the redirect handlers do, and both call SSLCommerz' validation API before anything changes.
- Every gateway message is stored raw (`payment_gateway_events`) before processing; the `verify_sign` hash is checked; the store password never leaves the server and is stripped from stored payloads.
- Amount, currency and `tran_id` must match the stored payment (DB rule `PAYMENT_AMOUNT_MISMATCH`).

### Platform hardening

- HTTPS everywhere (X-09): Caddy with automatic Let's Encrypt certificates, HSTS, HTTP → HTTPS redirect.
- Headers: CSP (self + the video player and SSLCommerz domains), `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, frame-ancestors none.
- CSRF: the refresh cookie is SameSite=Lax and only accepted on `POST /auth/refresh` with a custom header; every other route uses the bearer token.
- Uploads: type and size checked when the presigned URL is issued (content-type and length conditions in the S3 policy); file type re-checked from S3 metadata before a lesson can publish.
- Lesson HTML: Tiptap JSON is rendered by the app, never stored HTML, so a teacher cannot inject script.
- Secrets: AWS Systems Manager Parameter Store, loaded at container start; nothing in the repo; DB users split as in `tools/grants.sql` (the app cannot drop, truncate or alter tables).
- Personal data: logs never hold passwords, tokens or OTPs; IPs in attribution data are hashed with a daily salt.

## 7. Key flows

### 7.1 Checkout and payment (S-02, X-01, X-02)

The browser never tells the API that a payment succeeded; only the IPN (or the reconciliation job) does, after SSLCommerz' validation API confirms amount, currency and `tran_id`.

&#91;embedded content: checkout and payment · 13 steps, SSLCommerz hosted checkout\]

- **Step 2:** the order trigger checks the course is on sale, the student is verified and not enrolled, recomputes price and coupon discount, reserves the coupon use under a row lock and assigns `ORD-2026-000123`. A 0 BDT total is paid at once and skips steps 3–10.
- **Step 9:** the IPN handler stores the raw message, checks `verify_sign`, then queues validation; the success redirect (step 13) runs the same idempotent handler, so whichever arrives first wins and the second is a no-op.
- **Late or lost IPN:** `payments.reconcile` queries SSLCommerz for attempts pending > 15 min. Money for an expired order still pays it; money for an order the student already re-bought becomes `DUPLICATE` and lands in the admin's review list.
- **Risky payment** (`risk_level = 1`): the payment goes `ON_HOLD`; an admin releases or refuses it from the review screen.

### 7.2 Refund (A-06)

1. Admin opens the order, enters amount and reason, chooses gateway or manual (bKash / bank).
2. API inserts a `refunds` row (`REQUESTED`); the DB rejects amounts above what was paid or requests past the 7-day window without an override reason.
3. Gateway: worker calls SSLCommerz' refund API and polls its status. Manual: the admin enters the bKash / bank reference.
4. Status `COMPLETED` → triggers update the order (`PARTIALLY_REFUNDED` / `REFUNDED`), reverse teacher shares, post the transaction log, revoke access if chosen, and queue the refund email.

### 7.3 Media upload and playback (T-04, S-04, X-03)

1. Teacher picks a file; the API checks type and size limits and returns a presigned S3 POST (PDF, image, file) or a provider upload URL (video), and creates `media_assets` as `PENDING_UPLOAD`.
2. Browser uploads directly; on finish it calls `/media/uploads/:id/complete`. S3 files become `READY`; videos become `PROCESSING` until the provider's webhook marks them `READY`.
3. Student opens a lesson; the web app calls `GET /media/:id/url`. The API runs `fn_can_access_node`, logs the request, and returns a 5-minute S3 URL or a signed playback token.
4. The DB refuses to publish a lesson whose media isn't `READY`, and refuses to delete media a live lesson uses.

### 7.4 Course building and publishing (T-02 to T-08)

1. Teacher creates a course (`DRAFT`); the creator becomes course admin automatically.
2. Builds the tree; each lesson edit autosaves to its single draft revision.
3. "Publish lesson" → `sp_publish_lesson`: the draft goes live, the old live version becomes history, the node becomes visible.
4. Course admin publishes the course once at least one lesson is live; the API calls `revalidateTag` so the public page updates.
5. Delete is a soft delete of the whole subtree; a platform admin restores it from the admin panel (T-07).

### 7.5 Signup with attribution (V-05, X-06)

1. First visit: the web app stores `anon_id` and posts the UTM / click-id touch.
2. Signup sends `anon_id`; the API links earlier touches, sets `first_touch_id` and `signup_touch_id`, and queues the verification email.
3. The verification link sets `email_verified_at`; only then can the student buy.
4. At checkout the API stores the last touch on the order, so revenue is reported by source (#4).

## 8. Data architecture

MySQL is the single source of truth for everything except file bytes (S3, video host) and short-lived cache and queue state (Redis). The schema is the one delivered earlier: 41 tables, 93 CHECK constraints, 154 triggers, a balanced transaction log and a trigger-written audit log. It lives in `packages/db` (see the *EdTech Platform — Database Design* doc in this project for every table and rule).

### Where each kind of data lives

| Data | Store | Retention |
| --- | --- | --- |
| Users, courses, content tree, orders, payments, enrollments | MySQL (RDS) | Permanent; money tables at least 6 years |
| Lesson files, PDFs, images, attachments | S3 `edtech-media-prod` (private, versioned) | While referenced; orphaned uploads cleaned after 24 h |
| Video renditions | Bunny Stream or Cloudflare Stream | While referenced |
| Daily DB dumps | S3 `edtech-backups-prod` (separate account role, Object Lock) | 35 days daily, 12 monthly |
| Sessions cache, rate limits, role cache, idempotency keys | Redis | Minutes to 24 h; safe to lose |
| Job queues | Redis (BullMQ) | Until done; the outbox in MySQL is the durable copy |
| Raw analytics events | MySQL `analytics_events` | 13 months; rollups kept |
| Audit log, transaction log, gateway events | MySQL | At least 6 years; never edited |

### How the app writes

- Every write runs inside `withAudit(prisma, ctx, fn)`: one transaction that first sets `@app_actor_id`, `@app_request_id`, `@app_ip`, `@app_reason`, `@app_action` and `@app_source`. The audit triggers read them; a write outside it shows up as `DB_DIRECT`.
- Isolation is REPEATABLE READ (MySQL default). The triggers that need the newest data (coupon limits, refund totals, payouts) use row locks and locking reads, so the API needs no special isolation.
- Multi-row operations are stored procedures called inside the same transaction: `sp_publish_lesson`, `sp_soft_delete_node`, `sp_restore_node`.
- Reads for screens use Prisma; reports and dashboards read the views (`v_teacher_balances`, `v_ledger_balances`, `v_payments_needing_review` …) and rollup tables.

### Transaction log and audit log

- **Transaction log** (`transaction_logs`): every money movement (capture, gateway fee, refund, teacher share, reversal, payout) as a balanced debit/credit row, written only by triggers. The admin's revenue and payout screens read it, and `v_ledger_reconciliation` is checked nightly by a job that alerts if any line differs.
- **Audit log** (`audit_logs`): every insert, update and delete on 21 critical tables with old and new values, actor, request id and course. CA-04's "change history" screen is a paged query on `course_id`; A-02's user history uses `target_user_id`.

### Caching

| What | Where | Invalidated by |
| --- | --- | --- |
| Public course pages and catalog | Next.js ISR | `revalidateTag('course:<id>')` called by the API after publish, price change or unpublish |
| Course outline (public) | Redis, 10 min | Same event |
| Course-role lookups | Redis, 60 s | `course_teachers` change |
| Signed media URLs | Not cached | Issued per request (and logged) |

Catalog freshness matters for prices: the order trigger rejects a stale price (`PRICE_MISMATCH`), so a cached page can never charge the wrong amount; the page just reloads.

### Analytics pipeline (section 3.6)

1. **Collect.** The browser sends events to `POST /analytics/events` in batches; the API stamps time, user and touch, drops bots, clamps client time, and inserts into `analytics_events` (deduplicated by `event_uid`).
2. **Business facts** come straight from the operational tables, not events: orders, payments, refunds, enrollments, progress, quiz attempts.
3. **Roll up.** A worker job runs at 00:30 Asia/Dhaka and upserts yesterday (and re-computes the 2 days before, for late payments and refunds) into `analytics_daily_source` and `analytics_daily_course`.
4. **Serve.** The admin dashboard reads rollups for trends and live tables for today.

| Metric | Source |
| --- | --- |
| 1 Visits and signups by source | `attribution_touches`, `users.signup_touch_id` → `analytics_daily_source` |
| 2 Time on course page | `analytics_events` (`page_leave.engaged_ms`) |
| 3 Funnel per course | course\_view events → signups → orders → PAID orders |
| 4 Revenue by course, day, source | `orders` + `orders.attribution_touch_id`, net of `refunds` |
| 5 Cost per acquisition | `ad_spend` ÷ paid orders per channel |
| 6 Payment failure, abandoned checkout | `payments` statuses; orders EXPIRED / CANCELLED |
| 7 Completion and drop-off by chapter | `lesson_progress` joined to the content tree |
| 8 Quiz pass rate, most failed questions | `quiz_attempts`, `quiz_attempt_answers` (teacher previews excluded) |
| 9 Weekly active students | distinct users with `lesson_progress.last_viewed_at` in the week |
| 10 Repeat purchase rate | students with 2+ PAID orders |
| 11 Teacher activity | `audit_logs` (publishes, nodes created) |
| 12 Search terms | `search_logs`, zero-result first |

## 9. Async processing (worker)

The worker drains the database outbox into BullMQ queues and runs every scheduled job; any job can run twice without harm, because each one either checks state first or writes with a unique key.

### Outbox → queues

1. A transaction writes `outbox_events` alongside the change. For payments and refunds the DB triggers write it themselves (`ORDER_PAID`, `REFUND_COMPLETED`, `PAYMENT_NEEDS_REVIEW`); the API writes the others (`USER_REGISTERED`, `PASSWORD_RESET_REQUESTED`, `COURSE_PUBLISHED`).
2. The relay job polls every 2 s: `SELECT … WHERE status = 'PENDING' AND available_at <= now ORDER BY id LIMIT 100 FOR UPDATE SKIP LOCKED`, adds each to its queue with `jobId = outbox id`, marks it `PUBLISHED`.
3. If Redis is down, rows stay `PENDING` and go out when it returns; BullMQ's `jobId` makes a re-add a no-op.

### Queues

| Queue | Jobs | Retries | Notes |
| --- | --- | --- | --- |
| `email` | verification, reset, welcome-teacher, receipt, refund notice, admin alerts | 5, exponential from 30 s | `notification_logs.dedupe_key` (e.g. `receipt:<orderId>`) stops a second send; suppressed addresses skipped |
| `payments` | validate IPN, reconcile stale attempt, refund request / status check | 6, exponential from 1 min | Calls SSLCommerz; every call stored in `payment_gateway_events` |
| `media` | provider webhook → mark READY / FAILED, read duration and page count | 3 | Lessons can't publish until media is READY (DB rule) |
| `analytics` | daily rollups, ledger reconciliation check | 3 | Upserts, safe to re-run |
| `maintenance` | expire orders, purge old logs, delete orphan uploads, coupon-counter drift check | 3 | Purge sets `@app_allow_log_purge` only for the purgeable tables |

Failed jobs past their retries go to a dead-letter list and raise a Sentry alert; the admin panel shows them with a "retry" button.

### Schedule (Asia/Dhaka)

| Job | When | What it does |
| --- | --- | --- |
| `outbox.relay` | every 2 s | Moves outbox rows to queues |
| `orders.expire` | every minute | `v_orders_to_expire` → status EXPIRED (DB releases the coupon) |
| `payments.reconcile` | every 5 min | `v_stale_pending_payments` → SSLCommerz transaction query → same handler as the IPN |
| `media.cleanup` | hourly | Deletes `PENDING_UPLOAD` / `FAILED` uploads older than 24 h from S3 and the DB |
| `analytics.rollup` | 00:30 daily | Yesterday + 2 days back, upserted |
| `ledger.reconcile` | 01:00 daily | `v_ledger_reconciliation` and `v_coupon_counter_drift`; alert on any difference |
| `db.backup` | 02:00 daily | `mysqldump --single-transaction` → gzip → S3 backups bucket (X-09), on top of RDS snapshots |
| `logs.purge` | 03:00 Sunday | `auth_events`, `media_access_logs` > 12 months; `analytics_events` > 13 months |

Repeatable jobs are registered with fixed `jobId`s, so starting a second worker never doubles the schedule.

## 10. Deployment and infrastructure

Production is one EC2 instance running Docker Compose, plus managed RDS MySQL, S3 and SES in ap-south-1; staging is a smaller copy, and GitHub Actions deploys both from the same images.

### Environments

| Environment | Purpose | Hosting | Data | Payments |
| --- | --- | --- | --- | --- |
| Local | Development | `docker compose` (MySQL 8.4, Redis, MinIO for S3, Mailpit) | Seed script | SSLCommerz sandbox via a tunnel for IPN |
| Staging | QA, Playwright, demos | 1 × t4g.small EC2 + RDS db.t4g.micro | Anonymised copy, refreshed on demand | SSLCommerz sandbox |
| Production | Live | 1 × t4g.medium EC2 + RDS db.t4g.small (gp3, 20 GB, 14-day PITR) | Live | SSLCommerz live store |

### Production layout (AWS ap-south-1)

| Resource | Setting |
| --- | --- |
| VPC | Public subnet for EC2; private subnets for RDS; security groups allow MySQL only from the EC2 instance |
| EC2 | Ubuntu LTS, Docker Compose: `caddy`, `web`, `api`, `worker`, `redis`; IAM role grants S3, SES and Parameter Store access (no keys on disk); SSH closed, access via SSM Session Manager |
| RDS MySQL 8.4 | Parameter group: `time_zone = +00:00`, `log_bin_trust_function_creators = 1`, utf8mb4; encrypted at rest; automated backups 14 days; deletion protection on |
| S3 | `edtech-media-prod` (private, versioned, CORS for presigned uploads from the web origin); `edtech-backups-prod` (Object Lock, lifecycle to Glacier after 35 days) |
| SES | Verified domain with DKIM and SPF; bounce and complaint notifications → SNS → API webhook → `notification_suppressions` |
| DNS / TLS | Domain A record → Elastic IP; Caddy obtains certificates automatically |
| Secrets | SSM Parameter Store (SecureString): DB URLs, JWT keys, SSLCommerz store id and password, video provider keys |

### CI/CD (GitHub Actions)

1. On every pull request: install with pnpm, lint, type-check, unit tests, API tests and the 101-test DB suite against MySQL 8.4 and Redis service containers; Turborepo caches unchanged packages.
2. On merge to `main`: build one image per app (`web`, `api`, which also runs the worker), tag with the commit SHA, push to Amazon ECR.
3. Deploy to staging: run `prisma migrate deploy` as the migrator DB user, then `docker compose pull && up -d` over SSM; wait for `/readyz`; run Playwright.
4. Deploy to production on a manual approval: same steps; the previous image tag is kept for a one-command rollback.
5. Migrations are written to be backward compatible (add first, remove in a later release), so a rollback of the app never needs a rollback of the schema.

Short restarts during a deploy (a few seconds while containers swap) are accepted for phase 1; blue-green arrives with the move to ECS (section 11).

### Approximate monthly cost

Rough on-demand figures from memory, not looked up; check the AWS pricing calculator before budgeting.

| Item | Approximate USD / month |
| --- | --- |
| Production EC2 t4g.medium + storage | 30–35 |
| Production RDS db.t4g.small + 20 GB + backups | 30–40 |
| Staging (EC2 + RDS, smaller) | 25–30 |
| S3, SES, CloudWatch, data transfer at phase-1 volume | 5–15 |
| Video host (Bunny or Cloudflare), Sentry, uptime check | depends on video minutes; free tiers likely cover the rest |

## 11. Observability, reliability and scaling

Phase 1 targets 99.5 % monthly availability (about 3.6 h of downtime a month) with no lost payment and a recovery point under 5 minutes; that is reachable on one server because every payment step is re-checkable.

### Observability

| Signal | Tool | What |
| --- | --- | --- |
| Errors | Sentry (web + api + worker) | Unhandled errors, failed jobs past retries, slow transactions; release tagged per deploy |
| Logs | pino JSON → CloudWatch Logs | Every line carries `requestId` and `userId`; 30-day retention; no secrets or tokens |
| Uptime | Uptime check on `/healthz` and the home page, every 1 min | Alerts by email and Slack |
| Health | `/healthz` (process up), `/readyz` (MySQL, Redis, S3 reachable) | Used by the deploy script before switching traffic |
| Metrics | CloudWatch: EC2 CPU / memory / disk, RDS CPU / connections / free storage | Alarms at 80 % |
| Business alarms | Worker jobs | Payment failure rate > 20 % in an hour; any reconciliation difference; outbox backlog > 5 min; any DLQ job |

### Failure handling

| Failure | Effect | Recovery |
| --- | --- | --- |
| IPN lost or late | Order stays PENDING | `payments.reconcile` asks SSLCommerz within 5 min; late money still pays the order (DB rule) |
| Student closes the tab after paying | No redirect reaches us | Same as above; receipt email still goes out |
| Redis down | Jobs and rate limits pause; logins still work | Outbox keeps every side effect; relay resumes |
| Email provider down | Emails delayed | Retries for \~1 h, then DLQ + alert |
| Video provider down | Videos don't play; everything else works | Status banner; nothing to repair |
| EC2 instance lost | Site down | Rebuild from the image and `docker compose up` in < 30 min (runbook); data is on RDS and S3 |
| Bad migration / data error | Wrong data | RDS point-in-time restore (5-min granularity) to a new instance; audit log shows what changed |

**Backups (X-09):** RDS automated backups with 14-day point-in-time recovery, plus the daily logical dump to a separate S3 bucket with Object Lock. A restore drill runs monthly and is timed.

### Scaling path

Nothing in phase 1 needs scaling; these are the next steps, in order, when the numbers call for them.

1. **More traffic on public pages:** put CloudFront in front of the web app and S3 (the spec already names it).
2. **API CPU:** move from one EC2 to ECS Fargate with 2+ API tasks behind an ALB; the API is stateless already (tokens + Redis).
3. **Worker load:** run the worker as its own service with its own scaling.
4. **Database:** larger RDS class, then Multi-AZ, then a read replica for analytics queries.
5. **Analytics volume:** move raw events to PostHog or ClickHouse; keep rollups in MySQL.
6. **Module split:** `payments` or `media` can become separate services, since modules only meet through services and the outbox.

## 12. API surface, testing and open questions

The REST API lives under `/api/v1`, documented by `@nestjs/swagger` at `/api/docs` (internal only); the web app uses a client generated from that spec.

### Main endpoints

| Area | Endpoints | Who |
| --- | --- | --- |
| Auth | `POST /auth/register`, `/auth/verify-email`, `/auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/forgot`, `/auth/reset`, `/auth/change-password` | Public / any user |
| Catalog | `GET /courses`, `/courses/:slug`, `/courses/:slug/outline`, `/search` | Public |
| Learning | `GET /me/courses`, `/me/courses/:id/progress`, `PUT /me/progress/:nodeId`, `GET /nodes/:id` | Enrolled student |
| Media | `GET /media/:id/url`, `POST /media/uploads`, `POST /media/uploads/:id/complete` | Access-checked / teacher |
| Quizzes | `POST /quizzes/:id/attempts`, `PUT /attempts/:id/answers`, `POST /attempts/:id/submit`, `GET /me/attempts` | Student |
| Checkout | `POST /orders`, `POST /orders/:id/pay`, `GET /me/orders`, `POST /coupons/check` | Student |
| Gateway | `POST /payments/sslcommerz/ipn`, `/success`, `/fail`, `/cancel` | SSLCommerz only (IP allowlist + validation) |
| Studio | `POST /courses`, `PATCH /courses/:id`, `POST /courses/:id/teachers`, `POST/PATCH /nodes`, `POST /nodes/:id/draft`, `POST /nodes/:id/publish`, `DELETE /nodes/:id`, `POST /courses/:id/coupons`, `GET /courses/:id/history`, `GET /courses/:id/enrollments` | Course teacher / course admin |
| Admin | `/admin/users`, `/admin/teachers`, `/admin/courses/:id/admin`, `/admin/nodes/:id/restore`, `/admin/enrollments`, `/admin/orders`, `/admin/payments/review`, `/admin/refunds`, `/admin/revenue-shares`, `/admin/payouts`, `/admin/ad-spend`, `/admin/analytics/*` | Platform admin |
| Analytics | `POST /analytics/touch`, `POST /analytics/events` | Public, rate-limited |

### Testing strategy

| Layer | Tool | Scope |
| --- | --- | --- |
| Database rules | `packages/db` edge-case suite (101 tests) on MySQL 8.4 in Docker | Every trigger, CHECK, procedure; coupon race with two connections |
| Unit | Jest | Services, guards, price display, error mapping |
| API | Jest + Supertest on a real MySQL + Redis (Testcontainers) | Each endpoint's happy path, permission matrix (role × route), validation |
| Payment | Supertest against the SSLCommerz sandbox, plus recorded IPN fixtures | Success, fail, cancel, late IPN, duplicate IPN, risky payment |
| End to end | Playwright, Chromium + mobile WebKit, en and bn | Signup → verify → buy (sandbox) → learn → quiz; teacher build → publish; admin refund |
| Security | OWASP ZAP baseline scan in CI; `pnpm audit` | Before launch and weekly |

CI gates a merge on lint, type check, unit, API and DB suites; Playwright runs on every merge to `main` against staging.

### Open questions

- [ ] Video host: Bunny Stream or Cloudflare Stream? The `VideoProvider` port allows either; the choice sets signed-URL format and the player.
- [ ] Email provider: Amazon SES or Resend? SES suits the AWS setup; it needs sandbox exit and DKIM on the sending domain.
- [ ] SSLCommerz: hosted checkout with IPN is the design here; the spec marks it "not yet decided". Store credentials and an IPN URL are needed from the merchant panel.
- [ ] Domain and DNS: which domain, and who manages DNS (needed for TLS, SES and the IPN URL)?
- [ ] Course page caching: is a few minutes of delay after a teacher edits a published course page acceptable, or must it be instant?
