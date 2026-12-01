# Architecture (condensed) — full: Arch doc
Decisions behind these choices: `decision.md` D-001…D-012.

## Stack
| Layer | Choice | Ref |
|---|---|---|
| Web | Next.js 16 App Router (React 19), TS, Tailwind 4, shadcn/ui (Radix), next-intl 4 | Arch §3, §5, D-016 |
| Forms / data | React Hook Form + Zod; TanStack Query | Spec §4 |
| Rich text | Tiptap (store JSON, render read-only) | Arch §5, §6 |
| Tree DnD | dnd-kit + `fractional-indexing` | Arch §5 |
| PDF | `react-pdf` from signed URL | Arch §5 |
| Video | Provider player (Bunny or Cloudflare — undecided) | Arch §12 Q |
| API | NestJS 11, REST `/api/v1`, OpenAPI at `/api/docs` | Arch §4, §12 |
| DB | MySQL 8.4, Prisma 7, `withAudit()` | DB doc |
| Jobs | BullMQ on Redis + DB outbox | Arch §9 |
| Tests | Jest, Supertest, Playwright (Chromium + mobile WebKit, en + bn) | Arch §12 |

## Target repo layout (Arch §3) — not yet created
```
apps/web/app/[locale]/(public|learn|studio|admin)/   messages/en.json bn.json   lib/api/
apps/api/src/{main.ts,worker.ts,modules/*}
packages/{db,shared,emails,config}
```
Current disk: the DB package sits at project ROOT (`prisma/`, `src/db/`, `test/`, `tools/`). `apps/web` is created beside it; moving the DB into `packages/db` waits for separate approval (D-017).

## Web route groups (Arch §5, all under `/[locale]`)
| Group | Routes | Rendering |
|---|---|---|
| public | `/`, `/courses`, `/courses/[slug]`, `/courses/[slug]/preview/[nodeId]`, `/search`, `/teachers*`(NEW) | Static/ISR; preview SSR no-cache |
| auth | `/login` `/register` `/verify` `/forgot` `/reset` `/first-login` | Client |
| learn | `/learn/[slug]`, `/learn/[slug]/[nodeId]` | Client |
| account | `/account`, `/account/profile`, `/account/orders[/id]` | Client |
| checkout | `/checkout/[slug]`, `/checkout/result` | Client |
| studio | `/studio`, `/studio/courses[/new|/[id]/...]`, `/studio/earnings`, `/studio/account`, `/studio/help/uploads` | Client, noindex |
| admin | `/admin/...` (see frontend-spec) | Client, noindex |

## API modules (Arch §4) → main endpoints (Arch §12)
auth, users, courses, content, media, quizzes, learning, commerce, payments, payouts, analytics, notifications, audit, settings.
- Public: `GET /courses`, `/courses/:slug`, `/courses/:slug/outline`, `/search`; `POST /analytics/touch|events`
- Auth: `POST /auth/register|verify-email|login|refresh|logout|forgot|reset|change-password`
- Learner: `GET /me/courses`, `/me/courses/:id/progress`, `PUT /me/progress/:nodeId`, `GET /nodes/:id`, `GET /media/:id/url`
- Quiz: `POST /quizzes/:id/attempts`, `PUT /attempts/:id/answers`, `POST /attempts/:id/submit`, `GET /me/attempts`
- Checkout: `POST /orders`, `POST /orders/:id/pay`, `GET /me/orders`, `POST /coupons/check` (+ `Idempotency-Key`)
- Studio: `POST/PATCH /courses`, `/courses/:id/teachers`, `POST/PATCH /nodes`, `/nodes/:id/draft|publish`, `DELETE /nodes/:id`, `/courses/:id/coupons|history|enrollments`, `POST /media/uploads[/:id/complete]`
- Admin: `/admin/users|teachers|courses/:id/admin|nodes/:id/restore|enrollments|orders|payments/review|refunds|revenue-shares|payouts|ad-spend|analytics/*`

## Request / error conventions
- Every response error: `{ code, message, details, requestId }`; `code` is a DB/API code (e.g. `COUPON_EXHAUSTED`) → web translates via `packages/shared` error-code list (Arch §4 Errors).
- 409 `STALE_WRITE` on optimistic-lock miss → stale-edit dialog. Writes send `lockVersion`.
- Validation: server whitelists fields; client must never send `status`, `totalAmount` etc.
- Money: DECIMAL string from API; display `BDT 1,000` (en) / `৳ 1,000` (bn). Dates UTC → Asia/Dhaka.

## Auth & roles (Arch §6, Brief §2.6)
- Platform roles: `STUDENT`, `TEACHER`, `PLATFORM_ADMIN`. Course roles: teacher (via `course_teachers`), course admin (`courses.course_admin_id`).
- Access token in memory; refresh cookie SameSite=Lax + custom header on `POST /auth/refresh`.
- Route guard on web is UX only; server enforces (X-04). Unauthorized area → render 404 (D-011).
- Login redirect: student → `/account`, teacher → `/studio` (or `/first-login` if `mustChangePassword`), admin → `/admin`.
- Lockout 5 fails → 15 min. Suspended → W1-14. Unverified email can log in, can't buy (DB rule `EMAIL_NOT_VERIFIED`; Brief Q5 default).

## Frontend ↔ backend
- Public pages: server fetch, ISR tags `course:<id>`, API calls `revalidateTag` on publish.
- App screens: TanStack Query hooks over `lib/api` client. Generated from OpenAPI later; mock adapter now (D-013).
- Uploads: browser → presigned S3 POST / provider URL directly, then `complete` call. API never streams bytes.
- Media: `GET /media/:id/url` per view (5 min S3 / 2 h video token), never cached.
- Payments: browser never reports outcome; result page polls server (Brief W1-20).
- Analytics: `anon_id` cookie + UTM touch on first visit; `page_view` / `page_leave` (`engaged_ms`, sendBeacon); progress every 15 s + on leave.

## Environments (Arch §10)
| Env | Hosting | Notes |
|---|---|---|
| Local | docker compose: MySQL 8.4, Redis, MinIO, Mailpit | SSLCommerz sandbox via tunnel |
| Staging | t4g.small EC2 + RDS micro | Playwright, demos |
| Prod | t4g.medium EC2 + RDS small, ap-south-1, Caddy | Live SSLCommerz |
