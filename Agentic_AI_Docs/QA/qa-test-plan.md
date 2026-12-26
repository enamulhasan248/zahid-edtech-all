# Shikhi EdTech Platform — Phase 1 QA Test Plan (for Claude Code)
Version 1.1 · 2026-12-04 (user decisions UD-01…UD-23 added) · Author: QA (senior) · Branch under test: `feat/web-frontend` (D-047) + backend slices 0–6
Sources: `Agentic_AI_Docs/*` (state, requirements, requirements-trace, frontend-spec, api-contract, error-codes, backend-spec, db-summary, decision, conventions), Brief §2.4–2.6 + Q1–Q24 defaults (D-020).

---

## 0. Instructions to Claude Code (read first)

1. **Mode = test and report, not fix.** Do not edit source docs, DB, Prisma, SQL, Docker, or app code to make a test pass. Log a defect instead (template §6). Fixes happen only after the user approves them.
2. **New test code** (Playwright E2E, axe checks, helpers) goes in a proposed folder `apps/web/e2e/` + `playwright.config.ts`. Adding `@playwright/test` and `@axe-core/playwright` is a dependency change: **ask the user before installing** (D-026 approves Playwright in principle). Until approved, use the existing scratch approach (`playwright-core` + system Chrome, outside the repo).
3. **Never test against anything but local** (docker compose). Stub payment gateway only (`PAYMENT_GATEWAY=stub`, D-038). No real emails leave the machine (Mailpit).
4. **Windows host:** use `python` not `python3`; stop dev servers by port PID, never by image name (state.md).
5. **Order of work:** §1 setup → §3 REG baseline → §4 suites in the order listed (P1 suites first) → §5 E2E journeys → §6 report.
6. **Output:** write results to `qa/results/YYYY-MM-DD-run.md` (results table + defects + trace matrix). Do not update `state.md`, `backlog.md` or `decision.md` until the user approves the summary (Agentic_AI_Docs files have a 150-line limit; this plan lives outside that folder on purpose).
7. Expected results marked **UD-nn** are user decisions of 2026-12-04 (§10). They override the docs where they differ. If the app behaves otherwise, log a defect and tag it `UD-nn`. Several of them are likely to need code changes, so expect failures. Any remaining "VERIFY" note means: record what happens and raise it as a question, not a defect.

---

## 1. Environment and preconditions

| Step | Command / action | Check |
|---|---|---|
| ENV-1 | `docker compose up -d --wait` | MySQL 8.4, Redis 7, SeaweedFS (:8333), Mailpit healthy |
| ENV-2 | `pnpm db:setup` | Migrations incl. `20261203000000_new_items` applied; collation `utf8mb4_unicode_ci` (D-032) |
| ENV-3 | `pnpm --filter @shikhi/api dev` and `pnpm --filter @shikhi/api dev:worker` | `GET /healthz` 200; `GET /readyz` → `{mysql,redis,s3}` all ok |
| ENV-4 | `pnpm --filter @shikhi/api seed:demo` (once) | Accounts below exist; 5 courses; purchases via stub gateway |
| ENV-5 | `pnpm --filter @shikhi/web dev` → http://localhost:3000 | `/` redirects to `/en` or `/bn` by Accept-Language (D-028) |
| ENV-6 | Open Mailpit UI | Inbox reachable; used for all email checks |
| ENV-7 | Record versions (node, pnpm, Chrome) and git SHA in the results file | — |
| ENV-8 | Rate limits (UD-23): run all suites with raised limits through env/config, **except** AUTH-07, AUTH-29, CAT-07 throttle checks and SEC-09, which run with the real limits (separate run). If limits can't be raised without a code change, ask the user | Record which mode each suite ran in |

### 1.1 Test accounts (password `shikhi-demo-2026`, D-049)
Read the seed script for the full list (state.md shows "…"). Minimum known:

| Persona | Account | Role |
|---|---|---|
| ADM | admin@shikhi.example | PLATFORM_ADMIN |
| CA1 | nusrat@shikhi.example (confirm which teacher is course admin of which course in seed) | TEACHER + course admin |
| T1 | rafiq@ / tanvir@ / maliha@shikhi.example | TEACHER (check course roles) |
| S1 | ayesha@email.com | STUDENT, enrolled (seed purchase) |

### 1.2 Extra fixtures to create (via real API/UI; record IDs in results)
| Fixture | How | Used by |
|---|---|---|
| S-NEW unverified student | Register, do not click link | CHK, AUTH |
| S-FRESH verified student, no enrollments | Register + verify via Mailpit | CHK, LRN |
| S-SUSP suspended student | Admin suspends with reason | AUTH, RBAC |
| T-NEW new teacher with temp password | Admin creates (W3-04); copy temp pw shown once | AUTH, STU |
| T-EXP teacher whose temp pw is > 72 h old | Create, then move `temp_password_expires_at` back **only in the test DB `edtech_api_test`** or via a time-shift helper; ask first if this needs a DB write on the dev DB | AUTH |
| C-FREE published course, price 0 | CA sets price 0 | CHK |
| C-PAID published course, price 1000 | — | CHK, LRN |
| C-DRAFT draft course with no published lesson | — | CA, CAT |
| C-UNPUB course with enrollments, then unpublished | — | CAT, LRN |
| Coupons on C-PAID: `PCT20` (20%), `FIX995` (→ total 5), `ONEUSE` (max 1), `EXPIRED`, `FUTURE`, `PAUSED`, `MIN2000` (min order 2000), `OTHERCOURSE` (other course), platform coupon `PLAT10` | CA + admin | CHK |
| Quiz Q-LIM: 3 questions (single, multi, true/false), maxAttempts 2, pass 60%, showCorrectAnswers on | Studio | QZ |
| Quiz Q-OPEN: no pass mark, unlimited attempts | Studio | QZ |
| Lessons of each kind: TEXT, PDF, IMAGE, VIDEO (small MP4 — seed has none), FILE attachment | Studio | LRN, STU |
| Bangla data: course title, lesson text, review, user name in Bangla script | Studio / register | I18N |

---

## 2. Approach

### 2.1 Test levels and tools
| Level | Tool | Scope |
|---|---|---|
| Static | ESLint, `tsc`, `next build`, i18n parity script | whole repo |
| Unit | Jest (`src/**/*.spec.ts`, web 31 tests) | logic, kit components |
| API | Supertest `test/*.api.ts` on compose MySQL/Redis (DB `edtech_api_test`, D-036) | every endpoint, role matrix |
| E2E | Playwright: Chromium desktop + mobile WebKit, `en` + `bn` (Arch tests row) | journeys, UI, states |
| A11y | axe-core in Playwright + manual keyboard pass | WCAG 2.1 AA |
| Visual / responsive | Playwright screenshots at 390 / 768 / 1280 | KEY pages (K) |
| Email | Mailpit API | content, locale, links |
| Security | Supertest + Playwright + manual | §4.16 |
| Resilience | stop containers / intercept network | §4.19 |

### 2.2 Priority and severity
- **P1** = Must (M) requirement, money, access control, data integrity. **P2** = Should (S) requirement, UX states. **P3** = polish.
- Defect severity: **S1 Blocker** (money wrong, data leak, role sees higher area, crash on core journey) · **S2 Critical** (M feature broken, no workaround) · **S3 Major** (S feature broken or M with workaround, wrong error copy) · **S4 Minor** (cosmetic, copy, layout).

### 2.3 Exit criteria
All P1 cases pass; no open S1/S2; S3 have a user-approved plan; existing suites green; axe shows no serious/critical issues on KEY pages; every requirement ID in §7 has ≥1 passing case.

### 2.4 Conventions used below
`→` expected result. Error codes are the API `code`; UI must show `errors.<CODE>` copy in the current locale (never the raw code or English text on `/bn`). "404 page" = the ordinary not-found page (D-011), never 403 or a login redirect that reveals the address.

---

## 3. REG — regression baseline (run first, P1)

| ID | Check | Expected |
|---|---|---|
| REG-01 | `pnpm lint`, `pnpm typecheck` (all workspaces) | 0 errors |
| REG-02 | `pnpm --filter @shikhi/web build` with API running, then with API stopped | both succeed (`buildFallback`) |
| REG-03 | API unit + API suites (`test/*.api.ts` incl. `permissions.api.ts`, `community.api.ts`, `journeys.api.ts`) | all green; record counts and duration |
| REG-04 | Web unit tests | 31/31 green |
| REG-05 | DB suite `tools/test-db.sh` | all pass (101/101 at D-032) |
| REG-06 | i18n parity script | en and bn key sets equal (1578 keys); no empty values |
| REG-07 | `requirements-trace.md` test files exist for every "done" row | none missing |
| REG-08 | OpenAPI at `/api/docs` lists every endpoint in `api-contract.md` | diff = empty; list extras/missing |

---

## 4. Functional, UI and non-functional suites

### 4.1 RBAC — role visibility and server authorization (X-04, D-011, D-012, Brief §2.6) — P1

**Route-group matrix** (run every cell, in both locales, deep-link typed into the address bar while signed in as that persona):

| Area | Visitor | Student | Teacher (not CA) | CA | Admin |
|---|---|---|---|---|---|
| Public `/`, `/courses…`, `/teachers…`, legal | ✓ | ✓ | ✓ | ✓ | ✓ |
| `/account*`, `/learn/*`, `/checkout/*` | → `/login?returnTo` (account/checkout) | ✓ | `/account*`, `/checkout*` → `/studio`; `/learn/*` preview (D-055) | as teacher | `/account*`, `/checkout*` → `/admin`; `/learn/*` preview (D-055) |
| `/studio*` | 404 page | 404 page | ✓ | ✓ | ✓ (teacher view) |
| Studio CA tabs `…/team|pricing|history|settings` | 404 | 404 | 404 (not drawn, URL → 404) | ✓ | ✓ |
| `/admin*` | 404 page | 404 page | 404 page | 404 page | ✓ |

| ID | Case | Expected |
|---|---|---|
| RBAC-01 | Run the matrix above (Playwright, all route families from `frontend-spec.md`) | As table; never a 403 page, "no permission" text, or a login redirect for studio/admin URLs |
| RBAC-02 | Avatar menu, 3 variants | Student: My Learning, Orders, Profile, Log out. Teacher: My Studio, Profile, Log out. Admin: Admin Console, Profile, Log out (D-055) |
| RBAC-03 | Scan all public + student pages' DOM/text (en+bn) for "studio", "admin", "স্টুডিও", "অ্যাডমিন", links to `/studio` or `/admin` | none found; support wording is "our team"/"support" |
| RBAC-04 | Login page | no "Teacher login" link, no role picker |
| RBAC-05 | Teacher (not CA) on a course workspace | Team, Pricing, History, Settings tabs and Publish course button **not rendered** (not disabled/hidden by CSS) |
| RBAC-06 | Teacher/admin in student view or preview | return banner with button back to own area, shown only to them |
| RBAC-07 | `robots`/`noindex` on studio and admin pages; sitemap | studio/admin `noindex`; absent from sitemap |
| RBAC-08 | Login redirect by role | student → `/account`; teacher → `/studio` (or `/first-login` if must change pw); admin → `/admin` |
| RBAC-09 | API: run `test/permissions.api.ts`; add spot checks with a student token on every `/admin/*` and studio route | anon → 401 on secured; student → 404 on admin/studio; no 5xx |
| RBAC-10 | IDOR: S1 requests `GET /orders/:id`, `/attempts/:id`, `/me/courses/:id/progress`, `/media/:id/url` belonging to another student | 404 (not 403, no data) |
| RBAC-11 | Teacher of course A calls studio endpoints for course B (nodes, coupons, history, enrollments) | 404 |
| RBAC-12 | Teacher removed from a course (CA-01) while their tab is open; next action | 404 / redirected; role cache busted ≤ 60 s (check immediately — should be immediate because cache is busted) |
| RBAC-13 | Admin view switcher is not impersonation (Q24) | admin acts as self in every view; audit actor = admin |
| RBAC-14 | Emails to students/teachers contain no links into higher areas (teacher welcome → normal login) | verified in EML suite |

### 4.2 AUTH — registration, verification, login, sessions (V-05, S-01, T-01, X-07) — P1

| ID | Case | Expected |
|---|---|---|
| AUTH-01 | Register valid (name, email, password ≥ 10, consent, language) | 201; signed in; verify email in Mailpit in chosen language; land on W1-09 |
| AUTH-02 | Register: password 9 chars; common password (e.g. `password123`); empty fields; bad email | field errors `TOO_SHORT`, `TOO_COMMON`, `REQUIRED`, `INVALID` inline, translated; password meter reacts |
| AUTH-03 | Register with existing email in another letter case (e.g. `Ayesha@Email.com` when `ayesha@email.com` exists); also log in, forgot password, admin create teacher, and profile email change with mixed case | Emails are case-insensitive everywhere (UD-01): register → `EMAIL_TAKEN`; login and forgot work with any case; create teacher / email change to a case variant of another user's email → `EMAIL_TAKEN` |
| AUTH-04 | Register without consent checkbox | blocked client-side and server-side |
| AUTH-05 | Register after landing with UTM (`?utm_source=facebook…`) | user `signup_touch_id` set; shows under FACEBOOK in #1 after rollup |
| AUTH-06 | Verify link: valid / reused / expired (> 24 h) / tampered / too many attempts | success / `TOKEN_ALREADY_USED` "already verified" / `TOKEN_EXPIRED` / error / `TOKEN_LOCKED` (W1-10 four states) |
| AUTH-07 | Resend verification: countdown; resend twice | only one live token (old link stops working); throttled → `RATE_LIMITED` with `retryAfterSeconds` shown |
| AUTH-08 | "Change email" on W1-09 | new address gets link; old link invalid |
| AUTH-09 | Unverified user signs in | allowed; email-verify banner explains buying needs verification (Q5) |
| AUTH-10 | Login wrong password ×5 (setting `max_login_failures`) | 5th → `ACCOUNT_LOCKED` with countdown from `lockedUntil` (15 min); correct password during lock still refused |
| AUTH-11 | Lockout uses settings: admin changes `max_login_failures` to 3 (W3-22, with reason) | locks after 3; restore setting after |
| AUTH-12 | Login non-existent email vs wrong password | same `INVALID_CREDENTIALS` message (no enumeration) |
| AUTH-13 | Suspended user logs in | W1-14 suspended page with support email + Log out |
| AUTH-14 | User suspended while signed in | sessions revoked; next API call → W1-14 / login; no partial data shown |
| AUTH-15 | `returnTo` handling: `/login?returnTo=/checkout/x` and malicious `returnTo=https://evil.example`, `//evil.example`, `/\evil` | internal path followed; external values ignored (open-redirect check) |
| AUTH-16 | Access token expiry (15 min): wait or shorten via env in a test run; perform action | one silent refresh then success; no visible error |
| AUTH-17 | Refresh cookie flags | `HttpOnly; Secure`(prod)`; SameSite=Lax; Path=/api/v1/auth` |
| AUTH-18 | `POST /auth/refresh` without `x-requested-with: shikhi-web` | rejected (CSRF rule) |
| AUTH-19 | Refresh token reuse (replay an old rotated cookie) | family revoked (`TOKEN_REUSE_DETECTED`); all tabs logged out on next call |
| AUTH-20 | Refresh fails (revoked/expired) | "session expired" handling: back to login with returnTo, no loop |
| AUTH-21 | Logout | cookie cleared; back button does not show private data; other tabs logged out on next call |
| AUTH-22 | Forgot password with existing and unknown email | identical neutral confirmation; email only for existing |
| AUTH-23 | Reset: valid / used / expired link; mismatched confirm; weak password | success revokes all sessions + other tokens; W1-13 expired/used state |
| AUTH-24 | Change password (W1-15 / W2-20 / W3-26) wrong current pw | `INVALID_CREDENTIALS`; success revokes other sessions, keeps current |
| AUTH-25 | Teacher first login with temp password | forced to `/first-login`; cannot reach other studio pages until changed; after change → `/studio` |
| AUTH-26 | Temp password > 72 h (T-EXP) | `TEMP_PASSWORD_EXPIRED` on W2-01 with "ask the platform team" copy |
| AUTH-27 | Profile email change (PATCH /me) | verified flag cleared, re-verify warning shown, verify mail sent; buying blocked until verified |
| AUTH-28 | Deactivated user login | Same page as suspended (W1-14: support email + Log out) but its wording says the account is closed, not suspended; en + bn (UD-02) |
| AUTH-29 | Throttling on login/register/forgot/reset | 429 `RATE_LIMITED`; UI shows wait time |
| AUTH-30 | Two tabs: logout in one, act in other | other tab gets session-expired handling |

### 4.3 CAT — public catalog, course page, preview, teachers, reviews (V-01…V-04, W1-01…W1-07) — P1

| ID | Case | Expected |
|---|---|---|
| CAT-01 | Home as visitor | hero + search, all published course cards (≤ 5, newest first, no carousel, Q15), how-it-works, teachers strip, reviews, trust row (SSLCommerz, lifetime, 7-day refund), FAQ, signup banner |
| CAT-02 | Home as enrolled student | "Continue learning" bar with last lesson above hero; link opens that lesson |
| CAT-03 | Home with zero published courses (unpublish all in test DB) | "Courses are coming soon" empty state |
| CAT-04 | Course card fields | title, teacher, price (BDT/৳, "Free" for 0), language; thumbnail; owned → progress + Continue instead of price |
| CAT-05 | Catalog filters: language, free/paid, teacher; sort newest / price asc; count | correct results; state in URL (reload + share keeps it); filtered-to-zero → "Clear filters" |
| CAT-06 | Catalog on 390 px | filters in a drawer |
| CAT-07 | Search by course title, teacher name, Bangla query, mixed case, leading/trailing spaces, `%`, `_`, `'`, 200-char query | correct matches; no SQL errors; each search logged in `search_logs` with result count + locale |
| CAT-08 | Search zero results | friendly message, full catalog below, "Tell us what you want to learn" → Contact |
| CAT-09 | Lesson text is not searchable (Brief 7.2) | query that only matches lesson body → 0 results |
| CAT-10 | Course page sections (visitor) | breadcrumb, title, language badge, price block (Buy now + "Have a coupon?"), includes-counts computed from outline, overview (Tiptap read-only), outline accordion chapter/section/sub-section, teachers → `/teachers/[id]`, refund note, FAQ, reviews + average |
| CAT-11 | Includes-counts | match real published counts of chapters, lessons, videos, PDFs, quizzes; drafts/deleted excluded |
| CAT-12 | Outline icons | free-preview lessons play icon + clickable; paid lessons lock icon; draft/unpublished/deleted nodes absent |
| CAT-13 | Variants: visitor / student not enrolled / enrolled / teacher of course / admin | Buy now → login+returnTo to checkout / → checkout / Continue learning / preview controls / preview controls |
| CAT-14 | Sticky buy bar on 390 and 768 | always visible; hidden or replaced for enrolled |
| CAT-15 | Old slug after slug change | redirects to canonical slug (no 404, no loop) |
| CAT-16 | Unpublished course URL | 404 for visitor and non-enrolled student; teachers/admin of the course see "no longer on sale"; an **enrolled student** sees the page with a "no longer on sale" note and a **Continue learning** button, no Buy button (UD-03) |
| CAT-17 | Draft course URL by visitor | 404 |
| CAT-18 | Free preview lesson (W1-05) as visitor | opens without login; preview banner + Buy; content renders with signed URL |
| CAT-19 | Preview URL of a paid (non-preview) node | paywall dialog (`NOT_ENROLLED`), never the content |
| CAT-20 | Free preview on unpublished course | 404 (free preview needs course PUBLISHED) |
| CAT-21 | Preview signed URL expired (wait > 5 min or intercept) | "link expired" state, silent refetch then retry button |
| CAT-22 | Teachers directory + search; teacher profile | photo, name, headline, bio, their published courses only; unknown id → 404; a suspended or deactivated teacher is hidden from the directory, the home teachers strip and search, and their profile URL → 404, but course pages still list them as a teacher (UD-04) |
| CAT-23 | Reviews: only visible reviews shown; average + count; course with no reviews | `rating:null` → no stars, no "0.0" |
| CAT-24 | Public pages cached (ISR); after CA publishes/changes price | page reflects change after revalidate (`/api/revalidate`), not stale beyond one reload |
| CAT-25 | Thumbnails/avatars via `GET /media/:id/public` | 302 to signed URL; non-PUBLIC asset id → 404 (D-043) |

### 4.4 CHK — checkout, payments, orders (S-02, S-07, X-01, X-02, W1-16…W1-20) — P1

| ID | Case | Expected |
|---|---|---|
| CHK-01 | Happy path C-PAID, stub gateway "Pay" | W1-19 transient → stub page → W1-20 "confirming" → success; enrollment ACTIVE only after server validation; receipt email (en/bn by locale) |
| CHK-02 | W1-20 never trusts redirect | open `/checkout/result?order=<id>` for an unpaid order manually → still pending/failed, no enrollment |
| CHK-03 | Stub "Fail" / "Cancel" | failed / cancelled variant; Retry available; order stays PENDING until TTL |
| CHK-04 | Result page long pending (block IPN / validation) | "pending long" message with order link; polling stops at a sensible limit |
| CHK-05 | `payments.reconcile` picks up a stuck payment (> 15 min) | becomes VALIDATED/FAILED; result/order pages reflect it |
| CHK-06 | Unverified student checkout | `EMAIL_NOT_VERIFIED` state with resend link; Pay hidden |
| CHK-07 | Already enrolled | `ALREADY_ENROLLED` state → "Go to course" |
| CHK-08 | Teacher or admin buys a course | 404 from the API; no Buy button, `/checkout/*` sends them to their own area (D-055) |
| CHK-09 | Course not on sale (draft/unpublished) | `COURSE_NOT_PURCHASABLE` state |
| CHK-10 | Price changed between page load and Pay (CA edits price in other tab) | `PRICE_MISMATCH` → page shows new price and asks to confirm |
| CHK-11 | Free course (C-FREE) | "Enroll free"; order PAID at once, enrollment source FREE; no gateway |
| CHK-12 | Coupons: `PCT20`, `PLAT10` | total recomputed; discount line; remove coupon restores price |
| CHK-13 | Coupon errors: unknown, `EXPIRED`, `FUTURE`, `PAUSED`, `MIN2000`, `OTHERCOURSE`, `ONEUSE` after used, per-user limit | `COUPON_NOT_FOUND`, `_EXPIRED`, `_NOT_STARTED`, `_INACTIVE`, `_MIN_ORDER`, `_NOT_FOR_COURSE`, `_EXHAUSTED`, `_ALREADY_USED`; each translated |
| CHK-14 | Coupon makes total 1–9 BDT (`FIX995`); CA sets price 1–9 | Both refused (UD-22): `ORDER_TOTAL_BELOW_GATEWAY_MIN` at checkout; `PRICE_BELOW_GATEWAY_MIN` on price save |
| CHK-15 | Coupon makes total exactly 0 (e.g. 100 % coupon) | Free enrolment (UD-05): button reads "Enroll free"; order PAID at once, no gateway; coupon redemption counted; receipt shows list price, discount, total 0 |
| CHK-16 | Total exactly 10 BDT and max 500000 BDT boundaries | 10 accepted; > max → `ORDER_TOTAL_ABOVE_GATEWAY_MAX` |
| CHK-17 | Coupon code matching (UD-06): `pct20`, `Pct20` vs ` PCT20`, `PCT20 `, `PCT 20`, `PCT-20` | Only letter case is ignored: `pct20` / `Pct20` apply `PCT20`. Any other difference (leading/trailing/inner spaces, hyphen) → `COUPON_NOT_FOUND`, on both `POST /coupons/check` and `POST /orders`; the UI must not silently trim |
| CHK-18 | Coupon check is advisory: coupon exhausted between check and order (two students, `ONEUSE`) | second order → `COUPON_EXHAUSTED`; counter consistent (`v_coupon_counter_drift` empty) |
| CHK-19 | Existing PENDING order for the course | "pending exists" → resume same order (200 same order, not a new one) |
| CHK-20 | Order expiry (`order_ttl_minutes` 60; shorten via settings for test) | `orders.expire` → EXPIRED; coupon redemption released; Pay → `ORDER_EXPIRED` |
| CHK-21 | Pay attempts > `max_payment_attempts` (10) | `PAYMENT_ATTEMPTS_EXCEEDED` "attempts exhausted" state |
| CHK-22 | Idempotency: double-click Pay / Enroll; refresh during request | one order, one payment attempt (key created once per user action, D-039); concurrent same key → `IDEMPOTENCY_IN_PROGRESS` handled quietly |
| CHK-23 | Mass assignment: send `totalAmount`, `status`, `discountAmount` in `POST /orders` | 422 `VALIDATION_FAILED` (forbidNonWhitelisted); DB recomputes amounts |
| CHK-24 | IPN with wrong amount / bad signature / replayed duplicate | `PAYMENT_AMOUNT_MISMATCH` → needs review; bad signature stored, not applied; duplicate idempotent; raw event stored first, store password stripped |
| CHK-25 | Second successful payment for same order (duplicate) | DUPLICATE payment appears in admin Duplicates tab; no second enrollment |
| CHK-26 | Result-page variants all reachable: confirming, success, pending long, failed, cancelled, review, expired, already owned | each renders correct copy + next action in en and bn |
| CHK-27 | Orders list (W1-16): number, date (Dhaka), course, amount, order + payment badges, filter by status; empty state; pending → "Resume payment" | correct |
| CHK-28 | Order detail (W1-17): totals, coupon, attempts, refunds, Go to course; Print/save receipt | print view clean (no nav), amounts match DB |
| CHK-29 | Order number format `ORD-2026-000123`, sequential, no gaps on failures | correct |
| CHK-30 | Attribution: order made after UTM visit | `attribution_touch_id` set; revenue under that source in #4 |

### 4.5 LRN — learning app (S-03, S-04, S-06, X-03, W1-21…W1-23) — P1

| ID | Case | Expected |
|---|---|---|
| LRN-01 | My learning (W1-21): continue card, enrolled cards with progress; empty state with catalog link | correct % (= `fn_course_progress`) |
| LRN-02 | Course home (W1-22): progress, Resume, Content tab ticks + quiz badges, Overview tab | Resume opens `lastNodeId` |
| LRN-03 | Player TEXT lesson | Tiptap JSON rendered read-only; headings, lists, links, Bangla text OK; no raw HTML |
| LRN-04 | Player PDF | browser PDF viewer from signed URL (D-045); multi-page; position page saved |
| LRN-05 | Player IMAGE | viewer with zoom |
| LRN-06 | Player VIDEO (upload a small MP4 — seed has none) | plays via signed URL; "Continue from mm:ss" prompt on return; positionSeconds saved |
| LRN-07 | Attachments ("Other files") | listed; downloadable (Q17: attachments only); each fetch is a fresh signed URL |
| LRN-08 | Signed URL policy | response `Cache-Control: no-store`; URL expires (5 min S3); expired → silent reload then retry; a URL for media not in the lesson's live revision → 404; draft-only media → 404 |
| LRN-09 | Media access logged | row in `media_access_logs` per fetch |
| LRN-10 | Media PROCESSING | "processing" state, page still usable |
| LRN-11 | Video host down (stop/intercept provider) | banner; rest of page works |
| LRN-12 | Mark complete / un-mark; progress bar updates; saved indicator | `lesson_progress` COMPLETED; course % recalculated |
| LRN-13 | Progress "highest wins": send lower positionSeconds after higher | stored value stays the higher |
| LRN-14 | Progress heartbeat every 15 s + on leave (sendBeacon) | requests observed; first-view insert race handled (D-048: one retry on 409) |
| LRN-15 | Progress PUT on a QUIZ node | `PROGRESS_NODE_NOT_LESSON`, UI unaffected |
| LRN-16 | Prev / Next order follows tree order, skips unpublished/deleted | correct at chapter boundaries; first/last disabled sensibly |
| LRN-17 | Outline sidebar (desktop) / drawer (phone) | current lesson highlighted; ticks; keyboard operable |
| LRN-18 | 100 % complete | completion panel on W1-22; certificate (`/me/courses/:id/certificate`) shows certificate no., name, course, teachers, date; 404 before 100 % |
| LRN-19 | Teacher unpublishes/deletes the lesson while student has it open | "lesson removed" state on next action |
| LRN-20 | Refund with revoke access | W1-21 card "access ended"; player shows access-ended state; API `NOT_ENROLLED` |
| LRN-21 | Course unpublished after enrolment; then teacher edits and publishes lessons in the unpublished course | Enrolled student keeps full access (lessons, PDFs, videos, quizzes, progress) to **the content as it was when the course was unpublished** (UD-07). Lessons published, or lesson revisions published, after the unpublish time are **not** shown to the student; lessons deleted after it VERIFY against the same rule (student still sees the unpublish-time snapshot). Outline, % and Prev/Next use the same snapshot |
| LRN-22 | Admin manual grant (A-04) | course appears in My learning, source MANUAL_GRANT; revoke removes access |
| LRN-23 | New lesson published after student hit 100 % | Certificate stays valid and downloadable with the original completion date; progress bar shows the new % (below 100); `enrollments.completed_at` not cleared (UD-08) |
| LRN-24 | Direct URL to a lesson of a non-enrolled course | paywall / 404 per `fn_can_access_node` mapping (404 hidden, 403 → paywall) |

### 4.6 QZ — quizzes, student side (S-05, W1-24…W1-26) — P1

| ID | Case | Expected |
|---|---|---|
| QZ-01 | Quiz intro: title, question count, attempts used/allowed, best score, past attempts, Start, **Skip for now** | all present; Skip goes to next lesson (quizzes never block progress) |
| QZ-02 | Next lesson reachable without taking quiz; course completion % ignores quiz pass | true |
| QZ-03 | Attempt UI: dots, one question per screen, radio (single/TF), checkboxes (multi), Prev/Next, Submit on last, Save & exit | correct controls per type |
| QZ-04 | Autosave: answer, reload page | answers restored; "Resume attempt" on intro |
| QZ-05 | Double-click Start / two tabs Start | one IN_PROGRESS attempt (guard); second call returns the open one |
| QZ-06 | Submit with unanswered questions | Warning names the count ("2 questions unanswered") with **Go back** and **Submit anyway**; Submit anyway → each unanswered question scores 0 and shows as unanswered in review (UD-09). All answered → no warning |
| QZ-07 | Score: single / multi / TF | Multiple choice is all-or-nothing: full points only for the exact set of correct options; missing one or adding a wrong one → 0 (UD-10). Totals match API `scorePoints/maxPoints/scorePercent` |
| QZ-08 | Pass mark set → pass/fail shown; no pass mark → score only | correct |
| QZ-09 | showCorrectAnswers on/off | review shows student answer + correct + explanation only when on |
| QZ-10 | Attempts exhausted (Q-LIM after 2) | Start disabled with reason (`QUIZ_ATTEMPTS_EXHAUSTED`); Skip still works |
| QZ-11 | Attempt becomes ABANDONED (UD-11) | An unfinished attempt always resumes (closing tab, logout, days later). It becomes ABANDONED **only** when the teacher publishes a changed quiz; then it does not count toward the attempt limit and the student starts a fresh attempt on the new version |
| QZ-12 | Answer after submit (replay PUT) | `ATTEMPT_FINAL` |
| QZ-13 | Answer with option id from another question / quiz | `INVALID_ANSWER` / `QUESTION_NOT_IN_QUIZ` |
| QZ-14 | Teacher edits quiz after student attempts | past attempt score/review unchanged (snapshot) |
| QZ-15 | Leave during attempt (link click / back) | leave confirmation; answers already saved |
| QZ-16 | Offline during attempt (Playwright `setOffline`) | connection-lost notice; answers resend on reconnect; no data loss |
| QZ-17 | Teacher preview attempt | marked `is_teacher_preview`; not counted in student stats or #8 |
| QZ-18 | Retry + Continue buttons on result | Retry only if attempts remain |

### 4.7 STU — studio, teacher (T-01…T-09, W2-01…W2-13, W2-18…W2-21) — P1

| ID | Case | Expected |
|---|---|---|
| STU-01 | Dashboard (W2-02): Create course, summary cards, course cards, needs-attention, recent activity; no-courses state | numbers match API |
| STU-02 | My courses list (W2-03): status, my role, students, edited; filters, search | correct per teacher |
| STU-03 | Create course (W2-04): title, language, overview (Tiptap), thumbnail, slug | creator = course admin; status DRAFT; duplicate slug → `SLUG_TAKEN`; Latin title → slug suggested automatically; **Bangla title → no slug generated, teacher must type a Latin slug** (save blocked with a field error until they do); Bangla characters in a slug refused (UD-12) |
| STU-04 | Details edit (W2-06) incl. slug change warning | old slug redirects (CAT-15) |
| STU-05 | Language change after a lesson is published | locked (`COURSE_FIELD_IMMUTABLE`, Q18); before publish → allowed |
| STU-06 | Stale write: two browsers edit same course/lesson/quiz | second save → `STALE_WRITE` stale-edit dialog "This item changed. Reload…"; no silent overwrite |
| STU-07 | Tree add at each level | CHAPTER at root; SECTION in chapter; SUBSECTION in section; LESSON/QUIZ under any of the three; QUIZ creates quiz row |
| STU-08 | Invalid tree ops (drag + API): lesson at root, section at root, chapter into section, anything under lesson/quiz, depth > 3 | drop refused in UI with message; API `INVALID_TREE` |
| STU-09 | Reorder with mouse, keyboard (space/arrows), touch (mobile WebKit) | order persists after reload (fractional sortKey); sibling conflict → `SORT_KEY_CONFLICT` handled by refetch |
| STU-10 | Free-preview toggle on lesson | appears as play icon on public outline after publish |
| STU-11 | Lesson editor (W2-08): breadcrumb, title, Tiptap, main media (one), attachments, free preview, draft/live bar | autosave with saved indicator; autosave failure (go offline) → visible warning, no data loss on reconnect |
| STU-12 | Draft vs live | students keep seeing live revision until Publish; after publish old live SUPERSEDED |
| STU-13 | Publish blocked list | no draft → `NO_DRAFT_TO_PUBLISH`; empty → `REVISION_EMPTY`; media not ready → `MEDIA_NOT_READY`; kind mismatch → `MEDIA_KIND_MISMATCH`; media from other course → `MEDIA_FROM_OTHER_COURSE`; each listed by name |
| STU-14 | Publish/unpublish containers and quiz | parent unpublished hides all children for students (`v_node_visibility`) |
| STU-15 | Upload widget (W2-09): drag/drop + picker; type and size limit text; progress; retry; replace | **Only image, video, PDF and .txt files are allowed** (UD-13), for main media, attachments and avatars (avatars: image only). The server checks the real file type, not just the name: `.docx`, `.zip`, `.xlsx`, `.exe`, and an `.exe` renamed to `.pdf` → `FILE_TYPE`, file not stored and not usable; too large → `FILE_TOO_LARGE`; the limits text in the widget lists exactly these types (en + bn) |
| STU-16 | Video upload | PROCESSING then READY (stub at once); FAILED state shows reason + retry |
| STU-17 | Abandoned upload (PENDING_UPLOAD) | removed by `media.cleanup` after 24 h (run job manually) |
| STU-18 | Media library (W2-10): files, status, where used; delete used file | `MEDIA_IN_USE` with where-used list; unused delete works |
| STU-19 | Quiz builder (W2-11): settings (attempts, pass %), questions DnD, options, correct marks, explanation | saves; reorder persists |
| STU-20 | Quiz validation at publish: no questions; question with no correct option; single-choice with 2 correct; TF with ≠ 2 options; pass % > 100 or < 0; empty prompt | `QUIZ_INVALID` with per-question list in UI |
| STU-21 | Delete question after attempts exist | soft delete only; past attempts unaffected |
| STU-22 | Preview mode (W2-12): visitor / paid switch | renders W1 pages with preview banner; teacher can open drafts; no progress/analytics recorded as a student |
| STU-23 | Delete node with children | confirm dialog shows count; whole subtree one batch; disappears for students |
| STU-24 | Deleted items (W2-13) + Request restore (reason) | request created; second request same batch → `DUPLICATE`; non-root → `NOT_BATCH_ROOT`; status visible to admin (W3-07) |
| STU-25 | Students tab (W2-18) | names only, no emails (Q20); progress %, enrolled/completed dates |
| STU-26 | Earnings (W2-19) | own shares, earned, paid, balance, payouts; matches `v_teacher_balances`; another teacher's data not reachable |
| STU-27 | Studio account (W2-20): photo upload/remove, name, bio, headline, language, password | headline shows on teacher profile; avatar non-image → `FILE_TYPE` |
| STU-28 | Upload guide (W2-21) static | renders both locales |
| STU-29 | Course switcher + role badge in studio shell | switches course; badge = Teacher / Course admin correctly |
| STU-30 | Teacher opens another teacher's course | free preview lessons only; cannot enroll; My Learning sends them to the studio (D-055) |

### 4.8 CA — course admin (CA-01…CA-04, W2-14…W2-17) — P1/P2

| ID | Case | Expected |
|---|---|---|
| CA-01 | Team: search active teachers, add, remove | added teacher gets studio access + "added to course" email (W2-22); removed loses access |
| CA-02 | Add a student (non-teacher) | `TEACHER_ROLE_REQUIRED` (search should not list them) |
| CA-03 | Remove course admin | `CANNOT_REMOVE_COURSE_ADMIN`; button not offered |
| CA-04 | Pricing: 0 (free), 1–9 refused (`PRICE_BELOW_GATEWAY_MIN`), 10 ok, decimals (999.50), negative, non-numeric | correct validation both sides |
| CA-05 | Course coupons create: percent > 100, fixed > price, end before start, max redemptions 0 | rejected with field errors |
| CA-06 | Edit used coupon | locked fields (`COUPON_IN_USE` / `COUPON_IMMUTABLE`); lower limit below usage → `COUPON_LIMIT_BELOW_USAGE` |
| CA-07 | Settings: publish checklist; publish course with no published lesson | `COURSE_HAS_NO_PUBLISHED_LESSONS` |
| CA-08 | Unpublish course (reason) | gone from catalog/search; enrolled keep access (LRN-21) |
| CA-09 | Delete course: must type exact name; with active enrollments | blocked `COURSE_HAS_ACTIVE_ENROLLMENTS`; without → soft deleted |
| CA-10 | History (W2-17): timeline, filters (table, actor, date), before/after diff | every studio write appears with actor; shows **only** content, team, price and coupon changes — **no order, payment, refund or enrollment rows**, in UI or in `GET /courses/:id/history` (UD-14) |
| CA-11 | Price change → revalidate public page | CAT-24 |

### 4.9 ADM — platform admin (A-01…A-08, W3-01…W3-26) — P1/P2

| ID | Case | Expected |
|---|---|---|
| ADM-01 | Dashboard: date range, KPI tiles vs previous period, revenue chart, top courses/sources, needs-attention counts; day-one empty | numbers equal API; empty range → empty charts, not errors |
| ADM-02 | Users list: tabs Students/Teachers/Admins, search, filters, sort, pagination, URL state | correct |
| ADM-03 | User detail tabs Overview/Courses/Orders/Sign-in/History | sign-in rows from `auth_events`; history from audit |
| ADM-04 | Suspend / reactivate / deactivate without reason | `STATUS_REASON_REQUIRED`; with reason → status + sessions revoked |
| ADM-05 | Suspend/deactivate the last platform admin (self) | `LAST_PLATFORM_ADMIN` |
| ADM-06 | Deactivate teacher with courses | `USER_HAS_TEACHING_ASSIGNMENTS` guard shown |
| ADM-07 | Reset password: email mode / temp mode | email sent / temp pw shown once |
| ADM-08 | Create teacher (W3-04): generated temp pw shown once; welcome switch; existing email | `EMAIL_TAKEN`; welcome email has **no** temp password (D-042) and links to normal login; reload → temp pw gone |
| ADM-09 | Courses list + detail tabs Team/Outline/Students/Orders/Coupons/History; unpublish any course | works on courses the admin doesn't teach |
| ADM-10 | Change course admin to non-teacher / to teacher | `INVALID_COURSE_ADMIN` / success + audit |
| ADM-11 | Deleted batches + Restore (reason) | restores exact batch; non-root → `NOT_BATCH_ROOT`; parent still deleted → `PARENT_DELETED`; live sibling took sortKey → `SORT_KEY_CONFLICT` with "move the live sibling first" copy; closes matching restore request; Decline request with reason |
| ADM-12 | Enrollments: grant (reason required), revoke; grant to someone already enrolled; grant to the course's own teacher; grant to a suspended or deactivated user | `ALREADY_ENROLLED`; own teacher → refused (`GRANT_FORBIDDEN`); suspended/deactivated → refused (UD-15) |
| ADM-13 | Access revoked (admin revoke, or refund with revoke) → student re-purchases or admin re-grants | Allowed; same enrollment reactivated, but the student **starts from the beginning**: lesson progress, resume point, course % and completion reset to 0; certificate unavailable until 100 % again; old progress does not appear anywhere in the student UI (UD-16) |
| ADM-14 | Orders list quick tabs + filters; order detail: summary, attempts, refunds, enrollment, shares, ledger, raw gateway messages | raw messages have no store password |
| ADM-15 | Payments tabs Needs review / Duplicates / Stuck / Failed; release / refuse with note | `PAYMENT_INVALID_TRANSITION` on wrong state; release → enrollment; admin alert email for review/duplicate |
| ADM-16 | Refund within 7 days, full, revoke access | order REFUNDED; enrollment REVOKED; refund email; ledger + teacher REVERSAL earning |
| ADM-17 | Partial refund then second partial; over-refund | PARTIALLY_REFUNDED → REFUNDED; `REFUND_EXCEEDS_PAID` |
| ADM-18 | Refund after 7 days without / with override (reason) | `REFUND_WINDOW_CLOSED` / allowed |
| ADM-19 | Manual refund without external reference | `REFUND_REF_REQUIRED`; complete/cancel transitions; double-click → one refund (Idem) |
| ADM-20 | Platform coupons + pause/resume | paused → `COUPON_INACTIVE` at checkout |
| ADM-21 | Revenue shares: sum > 100 % for a course; overlapping dates; non-teacher | `REVENUE_SHARE_OVER_100`, `_OVERLAP`, `_NOT_A_TEACHER`; new rate closes previous; share computed on post-coupon price (Q21) |
| ADM-22 | Payouts: record > balance; cancel payout; adjustment | `PAYOUT_EXCEEDS_BALANCE`; balances update; teacher sees it on W2-19 |
| ADM-23 | Ledger: balances, reconciliation card | all checks equal after every money test; mismatch shows red |
| ADM-24 | Analytics overview + 4 pages (§4.10) + freshness note | values match hand-computed fixtures |
| ADM-25 | Ad spend CRUD; CPA (#5) | CPA = spend ÷ paid orders per channel; channel with 0 orders → "—" not ∞/NaN |
| ADM-26 | Settings (W3-22): each key with reason; invalid values (negative TTL, min > max) | validated; audited; takes effect (AUTH-11, CHK-20) |
| ADM-27 | Audit log: search/filter, DB_DIRECT rows in red, detail drawer | every admin action present with reason |
| ADM-28 | Jobs (W3-24): queue health, failed jobs + Retry, outbox backlog, backup status | retry works; last backup time shown |
| ADM-29 | Monitoring (W3-25): sharing (`v_possible_account_sharing`), sign-in problems, email delivery | data shows for a user hitting > 5 IPs in 7 days. Simulate by inserting `media_access_logs` rows **into the test DB `edtech_api_test` only** — no header spoofing, never the dev DB (UD-17) |
| ADM-30 | Reviews moderation hide (reason) / show; contact messages list + handle | hidden review disappears from course page + average |
| ADM-31 | Admin global search + alerts in shell | finds users/courses/orders |
| ADM-32 | Admin account (W3-26) | name, email, language, password |

### 4.10 ANL — analytics capture and metrics (X-06, A-07, #1–#12) — P1/P2

| ID | Case | Expected |
|---|---|---|
| ANL-01 | First visit sets `anon_id` cookie + one touch with UTM/click ids/referrer/landing path | row in `attribution_touches`; IP hashed |
| ANL-02 | Channel mapping: utm_source facebook/fb, instagram, youtube, tiktok, google cpc/gclid, email, referral, none | correct MarketingChannel; untagged = DIRECT |
| ANL-03 | page_view / page_leave with `engaged_ms` (sendBeacon on tab close) | events stored, dedup by `event_uid` |
| ANL-04 | > 50 events per batch, > 60/min, bot UA, future timestamps | batch rejected/clamped; bots dropped; time clamped |
| ANL-05 | Studio/admin page views not sent | none in `analytics_events` |
| ANL-06 | Cookie notice (first visit) | shown once; dismiss remembered |
| ANL-07 | Rollup: run worker rollup manually; "today" hourly, last 3 days 00:30 Dhaka | metrics populate; without worker → 0 + freshness note (not an error) |
| ANL-08 | Metrics #1–#12 against a scripted dataset (known visits, signups, orders, refunds, failures, completions, quiz fails, searches) | each page equals expected numbers; #4 net of refunds; #8 excludes teacher previews; #12 zero-result terms first; #9 weekly distinct |
| ANL-09 | Date ranges across Dhaka midnight (UTC 18:00) | events land on the Dhaka day |
| ANL-10 | Charts with empty, one point, and many points (D-024) | readable; no overlap; axis labels in locale |

### 4.11 EML — transactional emails (X-07, X-10, W1-31, W2-22, W3-27) — P1

| ID | Case | Expected |
|---|---|---|
| EML-01 | Verify, reset, receipt, refund (student); welcome, added-to-course, reset (teacher); review needed, duplicate, refund done, teacher created (admin) | each sent once (dedupe key), in recipient's `preferred_locale`, same header/button/footer |
| EML-02 | Links | point to correct `/en` or `/bn` route; single-use tokens; no studio/admin links to lower roles |
| EML-03 | Bangla rendering | utf8 subject + body correct in Mailpit HTML and text parts |
| EML-04 | Worker down then up | emails sent after restart (outbox), no duplicates |
| EML-05 | Suppressed address | not sent; logged |
| EML-06 | Secrets | no tokens/temp passwords stored in outbox payloads (D-042) |

### 4.12 I18N — English / Bangla (X-10, D-004, D-028, D-029) — P1

| ID | Case | Expected |
|---|---|---|
| I18N-01 | Every page in `/en` and `/bn` (crawl) | no missing-key markers, no English UI strings on `/bn` (allow brand "Shikhi", D-019) |
| I18N-02 | Language switcher on every shell | keeps current route, query and scroll position reasonably; preference saved to profile when signed in |
| I18N-03 | `/` negotiation; unknown locale `/fr/courses`, `/xx` | Accept-Language → en/bn; unsupported locale → 404 page, no redirect (UD-18) |
| I18N-04 | Fonts | Noto Sans Bengali for Bangla, Archivo for Latin; `lang` attribute matches |
| I18N-05 | Numbers and money | Western digits + en-US grouping in both locales; `BDT 1,000` (en) / `৳ 1,000` (bn) |
| I18N-06 | Dates/times | shown in Asia/Dhaka in both locales |
| I18N-07 | All error codes in `error-codes.md` have en + bn copy (incl. `REVENUE_SHARE_OVER_100`, `DUPLICATE`, `INVALID_DATA`, `IDEMPOTENCY_IN_PROGRESS`) | script check: no fallback to generic message for a known code |
| I18N-08 | Bangla content round-trip (title, slug, lesson body, review, search) | stored and shown intact (utf8mb4), including conjuncts and emoji |
| I18N-09 | Long Bangla strings in buttons, tabs, tables at 390 px | no clipping/overflow |
| I18N-10 | Course language badge vs UI locale | independent (one language per course) |

### 4.13 UI — shared components (Brief §2.4, D-045) — P2

| ID | Component | Cases |
|---|---|---|
| UI-01 | CourseCard / PriceBlock | price, free, discounted, owned with progress, long title, missing thumbnail fallback |
| UI-02 | OutlineTree (read-only) | lock/play icons, ticks, quiz badges, deep nesting, collapse/expand, keyboard |
| UI-03 | ProgressBar | 0, 50.5, 100; label for screen readers |
| UI-04 | StatusBadge | every enum value for order, payment, refund, course, node, media, account — colour + text (not colour alone) |
| UI-05 | DataTable | search debounce, filters, column sort, pagination, page size ≤ 100, URL state, row actions, empty + filtered-to-zero, phone layout |
| UI-06 | ConfirmDialog (+reason) | reason required where Brief says (refund override, suspend, manual grant); Esc/Cancel do nothing; focus trap + return focus (native `<dialog>`) |
| UI-07 | Message system | field error next to field and announced; toast auto-dismiss + pause on hover; banner persistent; requestId shown in generic errors |
| UI-08 | Stale-edit dialog | appears on 409 `STALE_WRITE`; Reload loses nothing unsaved without warning |
| UI-09 | Upload widget | drag area, limits text, progress, retry, processing, replace, cancel |
| UI-10 | Media players | video, PDF, image zoom; expired-URL recovery; host-down banner |
| UI-11 | Email-verify banner | shown only to unverified signed-in users; resend works |
| UI-12 | Avatar menu (3 variants) + preview banner | RBAC-02, RBAC-06 |
| UI-13 | Tiptap editor | bold/italic/headings/lists/links; paste from Word/HTML stripped to allowed nodes; stored as JSON |
| UI-14 | dnd-kit tree | mouse, keyboard, touch; drop indicators; invalid drop feedback |
| UI-15 | SVG charts | empty/low/large data; tooltips keyboard-reachable; values formatted per locale |
| UI-16 | Skeleton / EmptyState / ErrorState + retry | retry re-fetches |
| UI-17 | Native `<details>` accordions (FAQ, outline) | keyboard + screen reader state |

### 4.14 STATE — base states on every page (Brief §2.5) — P2
For each page in `frontend-spec.md` (76 pages/variants), use Playwright route interception:

| ID | State | Method | Expected |
|---|---|---|---|
| STATE-01 | Loading | delay API 3 s | skeleton, no layout jump > minor |
| STATE-02 | Empty | return empty list | empty state with next action |
| STATE-03 | Error + retry | 500 once then 200 | error state; Retry recovers |
| STATE-04 | 404 | unknown id/slug | 404 page with home + catalog links |
| STATE-05 | 500 | API 500 always | friendly 500 with requestId |
| STATE-06 | Session expired | expire access + revoke refresh | back to login with returnTo, no data flash |
| STATE-07 | Offline | `context.setOffline(true)` | offline notice; recovers online |
| STATE-08 | Filtered-to-zero (lists) | filter with no match | distinct from empty; clear-filters action |
| STATE-09 | Maintenance page | switched on by an environment flag, locally only (UD-19) | every route shows the maintenance page in en + bn; flag off → normal. If no flag exists, log a defect (S3) |
Record a page × state grid in the results file.

### 4.15 RESP — responsive (X-05) — P1 for KEY pages
| ID | Case | Expected |
|---|---|---|
| RESP-01 | KEY pages (W1-01, 02, 04, 08, 11, 18, 20, 21, 23, 25; W2-07, 08, 11; W3-01, 03, 04, 10, 11, 12, 18, 19) at 390 / 768 / 1280, en + bn | no horizontal scroll, no overlap, tap targets ≥ 44 px on phone |
| RESP-02 | Breakpoint edges 599/600 and 999/1000 | layout switches cleanly |
| RESP-03 | Phone patterns | catalog filter drawer, sticky buy bar, learning outline drawer, admin tables scroll/stack, studio nav collapses |
| RESP-04 | Mobile WebKit project | checkout, player, quiz, DnD (touch) work |
| RESP-05 | 200 % browser zoom at 1280 | usable (WCAG 1.4.4 / 1.4.10) |

### 4.16 A11Y — accessibility (WCAG 2.1 AA; D-027) — P1 for KEY pages
| ID | Case | Expected |
|---|---|---|
| A11Y-01 | axe-core on every page, en + bn | 0 serious/critical |
| A11Y-02 | Keyboard-only: register → buy → learn → quiz; teacher builds tree + lesson + quiz; admin refund | completable; logical tab order; skip link |
| A11Y-03 | Focus ring | visible 2 px ink ring on every focusable (not red accent) |
| A11Y-04 | Dialogs, drawers, menus | focus trapped, Esc closes, focus returns to trigger |
| A11Y-05 | Forms | labels, `aria-invalid`, errors linked via `aria-describedby`, announced |
| A11Y-06 | Contrast | body ≥ 4.5:1; UI parts ≥ 3:1; accent text uses `accent-700` |
| A11Y-07 | Screen reader (NVDA or VoiceOver spot check) on KEY pages | headings structure, landmarks, button names, status messages (toasts, saved indicator) announced |
| A11Y-08 | DnD tree keyboard alternative with live announcements | works |
| A11Y-09 | Media | video has keyboard controls; images have alt (thumbnail alt = course title) |
| A11Y-10 | `prefers-reduced-motion` | animations reduced |

### 4.17 SEC — security — P1
| ID | Case | Expected |
|---|---|---|
| SEC-01 | Stored XSS: `<script>`, `<img onerror>`, `javascript:` links in names, headline, bio, course title, Tiptap JSON (crafted via API with HTML/marks/links), review body, contact message, coupon code, search query | rendered as text; Tiptap renders only allowed nodes; `javascript:` links stripped |
| SEC-02 | Reflected XSS in query params (`q`, `returnTo`, filters) | escaped |
| SEC-03 | Security headers / CSP on web + API | present; stub-checkout CSP allows WEB_ORIGIN form-action only (D-048) |
| SEC-04 | JWT tampering (alg none, changed role/sub, expired) | 401 |
| SEC-05 | Mass assignment on every write DTO (role, status, emailVerifiedAt, courseAdminId, price by non-CA, lockVersion skip) | 422 or ignored; `price` by teacher → 404/forbidden |
| SEC-06 | Enumeration | forgot neutral; login generic; hidden courses 404 |
| SEC-07 | Signed URLs | short TTL; not cached; not in logs; S3 bucket not publicly listable |
| SEC-08 | Upload abuse: wrong MIME, oversized, path traversal in filename, SVG with script as image | rejected or sanitised |
| SEC-09 | Rate limits (login, register, forgot, reset, coupons/check, contact 5/min, analytics), run with the **real** limits (UD-23) | 429 with retry info |
| SEC-10 | Log redaction | passwords, tokens, cookies, store password absent from pino logs |
| SEC-11 | Payment integrity | client cannot set amount/status; IPN signature + validation API required; success redirect alone never enrolls |
| SEC-12 | CORS | API only accepts WEB_ORIGIN with credentials |
| SEC-13 | Dependency audit `pnpm audit` | report high/critical (no auto-fix) |

### 4.18 CONC — concurrency and data integrity — P1
| ID | Case | Expected |
|---|---|---|
| CONC-01 | Parallel `POST /orders` same student + course (10×) | one PENDING order |
| CONC-02 | Two students race for last `ONEUSE` coupon | exactly one succeeds |
| CONC-03 | Parallel IPN + success redirect for same payment | one VALIDATED, one enrollment, one receipt, one ledger set |
| CONC-04 | Two refunds in parallel near the paid total | sum never exceeds paid |
| CONC-05 | Two teachers editing same lesson / tree move | `STALE_WRITE` / `SORT_KEY_CONFLICT`; no lost update |
| CONC-06 | Progress PUT burst on first view | no 5xx (D-048 retry) |
| CONC-07 | Audit completeness: after full E2E run, every write has an `audit_logs` row with actor + requestId; no DB_DIRECT rows from the app | true |
| CONC-08 | Append-only tables (ledger, logs, attempts after submit) | updates refused by DB (500-bug codes never appear in normal flows) |
| CONC-09 | `ledger.reconcile` + `v_coupon_counter_drift` after all CHK/ADM tests | clean |

### 4.19 JOBS / RES — worker and resilience — P2
| ID | Case | Expected |
|---|---|---|
| JOB-01 | Each scheduled job runs (trigger manually): outbox.relay, orders.expire, payments.reconcile, media.cleanup, analytics.rollup, ledger.reconcile, db.backup, logs.purge | effect visible; idempotent on second run |
| JOB-02 | Force a job failure past retries | appears in W3-24 failed list; Retry succeeds; Sentry hook called if DSN set |
| JOB-03 | `db.backup` | gzip dump in S3 bucket; status on W3-24 |
| RES-01 | Stop API: public pages | served from cache / fallback; app screens show error + retry |
| RES-02 | Stop Redis | Money actions (create order, pay, coupon check, refunds, payouts) refused with a clear "temporarily unavailable, try again" message, no partial writes; reading content, catalog and logging in keep working; outbox rows wait; everything recovers on restart with no duplicate emails or orders (UD-20) |
| RES-03 | Stop S3 | uploads and media show errors; rest works; `/readyz` 503 |
| RES-04 | Stop worker | no emails/rollups; resume cleanly; no duplicates |

### 4.20 PERF — light performance (≤ 5 courses, ≤ 50 students) — P3
| ID | Case | Target |
|---|---|---|
| PERF-01 | Lighthouse (mobile) on W1-01, W1-02, W1-04 | Performance ≥ 80, Accessibility ≥ 95, SEO ≥ 90 (W1-04 is the ad landing page) |
| PERF-02 | API p95 for catalog, course, outline, node, progress PUT (50 sequential + 10 parallel) | < 300 ms local |
| PERF-03 | Admin analytics pages with 13 months of synthetic data | load < 2 s |
| PERF-04 | Web JS bundle per route group | record sizes; flag routes > 300 KB gzip |

### 4.21 USAB — usability walkthroughs per role — P2
Run each as a timed task in Playwright headed mode; record clicks, time, dead ends, unclear copy. Judge against Nielsen heuristics (visibility of status, error recovery, consistency, recognition over recall).

| ID | Role | Task | Success criteria |
|---|---|---|---|
| USAB-01 | Visitor | From an ad link (`/bn/courses/x?utm_source=facebook`) find what the course covers and its price | ≤ 1 scroll on phone to price + Buy; outline visible; Bangla throughout |
| USAB-02 | Visitor | Watch a free preview, then buy | ≤ 6 steps to gateway; returns to checkout after signup |
| USAB-03 | Student | Apply a coupon and understand why one fails | error copy says what to do next |
| USAB-04 | Student | Resume yesterday's lesson | ≤ 2 clicks from home |
| USAB-05 | Student | Find receipt and refund policy | ≤ 3 clicks; policy states 7 days + how to request |
| USAB-06 | Student | Recover from failed payment | clear Retry; no duplicate charge fear (copy explains) |
| USAB-07 | Teacher | First login → first published lesson with a PDF | completable without help docs; checklist guides |
| USAB-08 | Teacher | Reorder chapters and understand why a drop was refused | message names the rule |
| USAB-09 | CA | Make course free for launch, create a 20 % coupon, publish | ≤ 5 min |
| USAB-10 | Admin | Handle a "payment needs review" alert end to end | from dashboard count to resolution ≤ 4 clicks |
| USAB-11 | Admin | Refund a student and confirm access ended | outcome visible on order + user pages |
| USAB-12 | Admin | Answer "which source gave the most paid students last week?" | found on acquisition/sales pages without export |
Report findings as UX defects (S3/S4) with screenshots and a suggested change.

### 4.22 CONS — fixed constraints (Spec §1.3, §3.8) — P1
≤ 5 courses / ≤ 50 students are planning figures only and **must not be enforced**: creating a 6th course and enrolling a 51st student both succeed (UD-21) · BDT only (no currency selector anywhere) · SSLCommerz only · no phone OTP / no phone field (Q14) · no teacher approval for publish · one-time purchase, lifetime access · one language per course · creator = course admin · 7-day refund window admin-processed · gateway min 10 BDT.

---

## 5. E2E journeys (Playwright, Chromium + mobile WebKit, en + bn) — P1

| ID | Journey | Key assertions |
|---|---|---|
| J1 | Visitor via UTM → course page → free preview → register → verify (Mailpit) → checkout with coupon → stub pay → result success → learn all lessons (text, PDF, image, video) → quiz pass → 100 % → certificate | enrollment after validation only; receipt email; progress; certificate data; attribution in #1/#3/#4 after rollup |
| J2 | Admin creates teacher → teacher first login → creates course, tree, lessons, quiz → publishes → CA sets price + coupon → publish course → student buys | course visible in catalog after revalidate; history rows; teacher earnings after admin sets share |
| J3 | Admin full refund with revoke → student sees access ended → ledger + teacher reversal → student buys again | REFUNDED, REVOKED, refund email, reconciliation clean; after re-purchase progress starts at 0 (UD-16) |
| J4 | Teacher deletes chapter → requests restore → admin restores → student sees content again | batch restored exactly; request closed |
| J5 | Free course enrolment (C-FREE) and repurchase attempt | FREE source; `ALREADY_ENROLLED` on second |
| J6 | Payment failure → retry → success; then duplicate IPN | one enrollment; duplicate in review tab; admin refuses/refunds duplicate |
| J7 | Student suspended mid-quiz | next save → suspended page; reactivation → attempt resumable |
| J8 | Two teachers on one course: add, concurrent edit (stale dialog), remove | access removed immediately |
| J9 | Whole J1 in Bangla on mobile WebKit | no English UI, layout intact |

---

## 6. Reporting

### 6.1 Results file (`qa/results/YYYY-MM-DD-run.md`)
1. Run info: date, git SHA, env versions, who/what ran it.
2. Summary: totals by suite (pass / fail / blocked / not run), P1 pass rate, open defects by severity.
3. Results table: `ID | Status | Evidence (screenshot/trace path, requestId) | Defect ID`.
4. Page × state grid (§4.14) and page × breakpoint × locale grid (§4.15).
5. Defects (template below), sorted by severity.
6. UD check list: for each UD-01…UD-23, pass/fail + defect ID; plus any remaining VERIFY observations as questions for the user.
7. Requirement trace (§7) with status per ID.
8. Proposed doc updates (state.md, backlog.md, decision.md) — **apply only after approval**.

### 6.2 Defect template
```
DEF-###  [S1–S4]  [P1–P3]  Title
Req / page: e.g. S-02 / W1-18      Test: CHK-14      Role + locale + viewport
Steps: 1… 2… 3…
Expected: …                         Actual: …
Evidence: screenshot / trace.zip / API request + response (strip tokens) / requestId
Suspected layer: web / api / db / worker    Notes: …
```

---

## 7. Requirement → test trace (must all be covered)

| Req | Tests |
|---|---|
| V-01 | CAT-01…09, CAT-25 |
| V-02 | CAT-10, CAT-13 |
| V-03 | CAT-10…12 |
| V-04 | CAT-18…21 |
| V-05 | AUTH-01…09 |
| S-01 | AUTH-10…24, AUTH-27 |
| S-02 | CHK-01…23 |
| S-03 | LRN-01, 02, 20…24 |
| S-04 | LRN-03…11 |
| S-05 | QZ-01…18 |
| S-06 | LRN-12…18 |
| S-07 | CHK-27…29 |
| T-01 | AUTH-25, 26; ADM-08 |
| T-02 | STU-01…05 |
| T-03 | STU-07…09 |
| T-04 | STU-11, 13, 15…18 |
| T-05 | STU-19…21 |
| T-06 | STU-11…14, 23 |
| T-07 | STU-23, 24; ADM-11 |
| T-08 | STU-10; CAT-18 |
| T-09 | STU-25 |
| CA-01 | CA-01…03 |
| CA-02 | CA-07…09 |
| CA-03 | CA-04…06 |
| CA-04 | CA-10 |
| A-01 | ADM-08 |
| A-02 | ADM-02…07 |
| A-03 | ADM-09…11 |
| A-04 | ADM-12, 13; LRN-22 |
| A-05 | ADM-14, 15 |
| A-06 | ADM-16…20 |
| A-07 | ADM-01, 24; ANL-07…10 |
| A-08 | ADM-21…23; STU-26 |
| #1–#12 | ANL-08 (one sub-case per metric), ADM-25 (#5) |
| X-01 | CHK-01…05, 21, 24…26 |
| X-02 | CHK-02, 25; CONC-03 |
| X-03 | LRN-08, 09; CAT-21, 25; SEC-07 |
| X-04 | RBAC-01…14 |
| X-05 | RESP-01…05 |
| X-06 | AUTH-05; ANL-01…05; CHK-30 |
| X-07 | EML-01…06 |
| X-08 | CA-10; ADM-27; CONC-07 |
| X-09 | REG health, JOB-03 (HTTPS = BE-6.2, out of scope) |
| X-10 | I18N-01…10; EML-03 |
| X-11 | REG-03 (`test/emails.api.ts` MessageChannel port) |
| NEW items (D-046) | CAT-22, 23; CHK-28 (print); LRN-18 (certificate); STU-18, 24, 26, 27; ADM-26, 29, 30; ANL-06 |

## 8. Out of scope / known limits (do not log as defects)
Real SSLCommerz sandbox (D-038, adapter pending) · real video host and email provider · HTTPS/Caddy, Dockerfile, CI (BE-6.2 awaiting approval) · final legal texts (drafts, Q12) · support email placeholder · Bangla brand name (D-019). Re-run CHK and J1/J3/J6 when the SSLCommerz sandbox arrives.

## 9. Open questions already known (check and report status)
- D-042 (plain TS emails) and D-043 (public image redirect) still "proposed — in use, confirm".
- Course history shows order/payment audit rows to course admins (state.md) — CA-10.
- `.gitignore` change left uncommitted — do not commit anything during testing.

## 10. User decisions (2026-12-04) — expected results that override or fill gaps in the docs
"Doc impact" = where the current docs or likely implementation differ. These are not yet in `decision.md` or the requirement docs; the user approves those edits separately.

| UD | Topic | Decision | Tests | Doc impact |
|---|---|---|---|---|
| UD-01 | Email letter case | Case-insensitive everywhere; one address regardless of case | AUTH-03 | — |
| UD-02 | Deactivated login | Same page as suspended, "account closed" wording | AUTH-28 | — |
| UD-03 | Enrolled student on unpublished course page | "No longer on sale" note + Continue learning | CAT-16 | — |
| UD-04 | Suspended/deactivated teacher | Hidden from directory/strip/search, profile 404; still listed on course pages | CAT-22 | — |
| UD-05 | Coupon → total 0 | Free enrolment, no gateway | CHK-15 | — |
| UD-06 | Coupon code matching | Ignore letter case only; spaces or any other difference → not found | CHK-17 | — |
| UD-07 | Course unpublished after enrolment | Full access, frozen at the content published when the course was unpublished; later publishes hidden from the student | LRN-21 | Not in docs; `fn_can_access_node` uses current live state → likely code + DB change |
| UD-08 | New lesson after 100 % | Certificate stays valid; progress shows new % | LRN-23 | — |
| UD-09 | Unanswered quiz questions | Warning with Submit anyway; blanks score 0 | QZ-06 | — |
| UD-10 | Multiple-choice scoring | All-or-nothing | QZ-07 | — |
| UD-11 | ABANDONED attempts | Only when teacher publishes a changed quiz; otherwise attempts resume | QZ-11 | — |
| UD-12 | Slug from Bangla title | Teacher must type a Latin slug | STU-03 | — |
| UD-13 | Allowed upload types | Image, video, PDF, .txt only; real file type checked | STU-15, SEC-08, UI-09 | Narrows T-04 ("other files") and ContentKind `FILE` → requirement + Brief change |
| UD-14 | Course history for course admins | Content, team, price, coupon changes only; no order/payment/refund/enrollment rows | CA-10 | Resolves state.md open question; backend change |
| UD-15 | Manual grant targets | Refuse course's own teacher and suspended/deactivated users | ADM-12 | — |
| UD-16 | Re-access after revoke | Allowed; student starts from the beginning (progress, resume, completion reset) | ADM-13, J3 | Progress currently kept per user+node → likely code change |
| UD-17 | Account-sharing test data | Insert rows in test DB only | ADM-29 | — |
| UD-18 | Unsupported locale URL | 404 | I18N-03 | — |
| UD-19 | Maintenance page | Environment flag | STATE-09 | — |
| UD-20 | Redis down | Money actions refused with clear message; reading and login keep working | RES-02 | — |
| UD-21 | 5 courses / 50 students | Planning figures, not enforced | CONS | — |
| UD-22 | Totals/prices 1–9 BDT | Refused | CHK-14, CA-04 | Matches docs |
| UD-23 | Rate limits in test runs | Raised for general runs, real limits for rate-limit tests | ENV-8, SEC-09 | — |
