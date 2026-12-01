# Requirements trace — master backend completion checklist
Status: todo / doing / done / cut (cut only with approval; Plan §1 cut line marked ✂n). Endpoints → `api-contract.md`. Test = API/unit test file (filled when green). Slice = backlog section BE-n.

| ID | Status | Module | Endpoint(s) / job | Test | Slice |
|---|---|---|---|---|---|
| V-01 | done | courses | `GET /courses`, `GET /search` | `test/learning.api.ts` | 3 |
| V-02 | done | courses | `GET /courses/:slug` | `test/learning.api.ts` | 3 |
| V-03 | done | content | `GET /courses/:slug/outline` | `test/learning.api.ts` | 3 |
| V-04 ✂6 | done | content, media | `GET /nodes/:id`, `GET /media/:id/url` (free preview) | `test/learning.api.ts` | 3 |
| V-05 | done | auth | `POST /auth/register`, `/verify-email`, `/resend-verification`, `/login` | `test/auth.api.ts`, `test/emails.api.ts` | 1 |
| S-01 | done | auth, users | `/auth/login`, `/forgot`, `/reset`, `/change-password`, `GET/PATCH /me` | `test/auth.api.ts`, `test/users.api.ts` | 1 |
| S-02 | done | commerce, payments | `POST /coupons/check`, `POST /orders`, `/orders/:id/pay`, SSLCommerz handlers | `test/payments.api.ts` | 4 |
| S-03 | done | learning, content | `GET /me/courses`, `GET /nodes/:id` | `test/learning.api.ts` | 3 |
| S-04 | done | media | `GET /media/:id/url` (text, PDF, video, image) | `test/learning.api.ts` | 3 |
| S-05 | done | quizzes | `/quizzes/:id[/attempts]`, `/attempts/:id[/answers,/submit]`, `GET /me/attempts` | `test/learning.api.ts`, `attempts.spec.ts` | 3 |
| S-06 | done | learning | `PUT /me/progress/:nodeId`, `GET /me/courses/:id/progress` | `test/learning.api.ts` | 3 |
| S-07 | done | commerce | `GET /me/orders`, `GET /orders/:id` | `test/payments.api.ts` | 4 |
| T-01 | done | auth, users | `POST /admin/teachers`, `/auth/login` (`TEMP_PASSWORD_EXPIRED`), `/auth/change-password` | `test/auth.api.ts`, `test/users.api.ts` | 1 |
| T-02 | done | courses | `POST /courses`, `PATCH /courses/:id`, `GET /studio/courses[/:id]` | `test/courses.api.ts` | 2 |
| T-03 | done | content | `GET /courses/:id/nodes`, `POST /nodes`, `PATCH /nodes/:id` (sortKey move) | `test/content.api.ts` | 2 |
| T-04 | done | media, content | `POST /media/uploads[/:id/complete]`, webhook, `POST /nodes/:id/draft`, `media.cleanup` | `test/media.api.ts`, `test/content.api.ts` | 2 |
| T-05 | done | quizzes | quiz builder routes, `QUIZ_INVALID` at publish | `test/content.api.ts`, `builder.spec.ts` | 2 |
| T-06 | done | content | `POST /nodes/:id/draft|publish|unpublish`, `DELETE /nodes/:id` | `test/content.api.ts` | 2 |
| T-07 | doing | content | `DELETE /nodes/:id`, `GET /courses/:id/deleted`, `POST /admin/nodes/:id/restore` | `test/content.api.ts` (admin restore: slice 5) | 2, 5 |
| T-08 ✂6 | done | content | `PATCH /nodes/:id {isFreePreview}` | `test/content.api.ts` | 2 |
| T-09 ✂5 | todo | learning | `GET /courses/:id/enrollments` | | 5 |
| CA-01 | done | courses | `GET/POST/DELETE /courses/:id/teachers`, `GET /studio/teachers` | `test/courses.api.ts` | 2 |
| CA-02 | done | courses | `POST /courses/:id/publish|unpublish`, `DELETE /courses/:id` | `test/courses.api.ts` | 2 |
| CA-03 | done | courses, commerce | `PATCH /courses/:id {price}`, `/courses/:id/coupons`, `PATCH /coupons/:id` | `test/courses.api.ts`, `test/payments.api.ts` | 2, 4 |
| CA-04 ✂3 | todo | audit | `GET /courses/:id/history` | | 5 |
| A-01 | done | users | `POST /admin/teachers` | `test/users.api.ts` | 1 |
| A-02 | doing | users, auth | `/admin/users[/:id]`, suspend / reactivate / deactivate / reset-password, history | `test/users.api.ts` (history: slice 5) | 1, 5 |
| A-03 | todo | courses, content | `PUT /admin/courses/:id/admin`, `/courses/:id/unpublish`, `/admin/nodes/:id/restore` | | 5 |
| A-04 | todo | learning | `GET/POST /admin/enrollments`, `/admin/enrollments/:id/revoke` | | 5 |
| A-05 | todo | commerce, payments | `/admin/orders[/:id]`, `/admin/payments` + release / refuse | | 5 |
| A-06 | doing | commerce, payments | `/admin/coupons`, `/admin/refunds` (+ complete / cancel), refund jobs | `test/payments.api.ts` (admin coupons: slice 5) | 4, 5 |
| A-07 | todo | analytics | `/admin/analytics/*`, `analytics.rollup` | | 5 |
| A-08 ✂4 | todo | payouts | `/admin/revenue-shares`, `/admin/payouts`, adjustments, `/admin/ledger`, `/studio/earnings` | | 5 |
| X-01 | doing | payments | `/orders/:id/pay`, `/payments/sslcommerz/*`, `payments.reconcile` | `test/payments.api.ts` (stub gateway; SSLCommerz adapter pending, D-038) | 4 |
| X-02 | done | payments (DB) | IPN / success handler → DB `VALIDATED` → enrollment; `PURCHASE_NOT_PAID` | `test/payments.api.ts` | 4 |
| X-03 | done | media | `GET /media/:id/url`, `media_access_logs`, `POST /media/uploads` checks | `test/media.api.ts`, `test/learning.api.ts` | 2, 3 |
| X-04 | doing | common | `JwtAuthGuard`, `RolesGuard`, `CourseRoleGuard` (done), ownership; role × route matrix per route | `test/pipeline.api.ts`, `src/common/guards.spec.ts` | 0–6 |
| X-05 | n/a BE | — | web only | — | — |
| X-06 | done | analytics, auth | `POST /analytics/touch`, register `anonId` → `first_touch_id`, `signup_touch_id`; order `attribution_touch_id` | `test/auth.api.ts`, `test/payments.api.ts` | 1, 4 |
| X-07 | done | notifications | outbox → `email`: verify, reset, receipt, refund (en + bn) | `test/emails.api.ts`, `test/payments.api.ts` | 1, 4 |
| X-08 | doing | audit | `withAudit()` ctx (`@Ctx()`) on every write + lint rule; history endpoints | | 0, 5 |
| X-09 | doing | infra | `/healthz` `/readyz` (done); HTTPS (Caddy), `db.backup` 02:00 | `test/health.api.ts` | 5, 6 |
| X-10 | todo | all | `preferred_locale` emails, utf8mb4, locale middleware | | 0–6 |
| X-11 | doing | notifications | `MessageChannel` port + SMTP adapter (done); templates + sends in slice 1 | | 0, 1 |

## Analytics (Spec §3.6; sources Arch §8)
| # | Status | Endpoint (`/admin/analytics/…`) | Source | Test | Slice |
|---|---|---|---|---|---|
| 1 | todo | acquisition | `attribution_touches`, `users.signup_touch_id` → `analytics_daily_source` | | 1, 5 |
| 2 | todo | courses | `analytics_events` `page_leave.engaged_ms` | | 5 |
| 3 | todo | courses | course_view → signup → order → PAID | | 5 |
| 4 | todo | sales | `orders` + `attribution_touch_id`, net of refunds | | 5 |
| 5 ✂2 | todo | acquisition | `ad_spend` ÷ paid orders per channel | | 5 |
| 6 | todo | sales | `payments` statuses; orders EXPIRED / CANCELLED | | 5 |
| 7 ✂1 | todo | courses | `lesson_progress` × tree | | 5 |
| 8 ✂1 | todo | courses | `quiz_attempts` / answers, teacher previews excluded | | 5 |
| 9 ✂1 | todo | engagement | distinct `lesson_progress.last_viewed_at` per week | | 5 |
| 10 ✂1 | todo | sales | students with 2+ PAID orders | | 5 |
| 11 ✂1 | todo | engagement | `audit_logs` (publishes, nodes created) | | 5 |
| 12 ✂1 | doing | engagement | `search_logs`, zero-result first | `test/learning.api.ts` (logging; dashboard slice 5) | 3, 5 |
