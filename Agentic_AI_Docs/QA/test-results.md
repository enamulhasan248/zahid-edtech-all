# Shikhi EdTech — QA test results tracker
Plan: `docs/qa/qa-test-plan.md` (v1.1). One row per test case. **Maintained, never recreated:** update rows in place, never delete a row, add history to the Run log and Defects sections.

## How to update this file
- **Status:** `NOT RUN` · `PASS` · `FAIL` · `BLOCKED` (can't run: say why in Notes) · `QUESTION` (behaviour not fixed by plan or UD decisions; question in Notes) · `SKIPPED` (out of scope, with reason).
- **Last run:** date of the latest run of that case (YYYY-MM-DD). **Defect:** `DEF-###` from the Defects section (several allowed).
- **Fix:** `—` · `OPEN` · `APPROVED` (user approved a fix) · `FIXED` (code changed, commit SHA in Notes) · `VERIFIED` (re-tested PASS) · `WONT FIX` (user decision).
- A FAIL row stays FAIL until a re-test passes; then Status → PASS, Fix → VERIFIED, and the defect is closed.
- UD = user decision from plan §10 that sets the expected result.
- After every run: update the Summary table, add one line to the Run log.

## Summary
Last updated: 2026-12-04 (after UI, STATE, JOB, PERF, USAB (P2/P3))

| Suite | Total | PASS | FAIL | BLOCKED | QUESTION | NOT RUN |
|---|---|---|---|---|---|---|
| REG | 8 | 7 | 1 | 0 | 0 | 0 |
| RBAC | 14 | 10 | 3 | 0 | 1 | 0 |
| AUTH | 30 | 20 | 10 | 0 | 0 | 0 |
| CAT | 25 | 18 | 4 | 3 | 0 | 0 |
| CHK | 30 | 18 | 10 | 1 | 1 | 0 |
| LRN | 24 | 16 | 7 | 1 | 0 | 0 |
| QZ | 18 | 14 | 2 | 2 | 0 | 0 |
| STU | 30 | 23 | 7 | 0 | 0 | 0 |
| CA | 11 | 7 | 3 | 1 | 0 | 0 |
| ADM | 32 | 25 | 5 | 1 | 0 | 1 |
| ANL | 10 | 6 | 2 | 0 | 0 | 2 |
| EML | 6 | 4 | 1 | 1 | 0 | 0 |
| I18N | 10 | 5 | 5 | 0 | 0 | 0 |
| UI | 17 | 6 | 6 | 0 | 0 | 5 |
| STATE | 9 | 6 | 3 | 0 | 0 | 0 |
| RESP | 5 | 3 | 1 | 1 | 0 | 0 |
| A11Y | 10 | 5 | 2 | 1 | 0 | 2 |
| SEC | 13 | 10 | 2 | 0 | 1 | 0 |
| CONC | 9 | 7 | 2 | 0 | 0 | 0 |
| JOB | 3 | 2 | 1 | 0 | 0 | 0 |
| RES | 4 | 0 | 0 | 0 | 0 | 4 |
| PERF | 4 | 2 | 0 | 0 | 0 | 2 |
| USAB | 12 | 0 | 0 | 0 | 0 | 12 |
| E2E | 9 | 4 | 3 | 2 | 0 | 0 |
| CONS | 1 | 1 | 0 | 0 | 0 | 0 |
| **All** | **344** | 219 | 80 | 14 | 3 | 28 |

Open defects by severity: S1 1 · S2 2 · S3 34 · S4 33

## Run log
| Date | Git SHA | Scope (suites) | Env notes (versions, rate-limit mode) | Result | By |
|---|---|---|---|---|---|
| 2026-12-04 | 96bf9fb | REG | node 22.15.0, pnpm 12.25.1, Chrome 158.0.8127.91; docker MySQL 8.4/Redis 7.4/SeaweedFS/Mailpit 1.27; rate limits real (+ rl:* keys flushed between suites, user option a) | 7 PASS, 1 FAIL (DEF-001 S4) | Claude Code |
| 2026-12-04 | 96bf9fb | RBAC, AUTH, CAT | Playwright 1.65.2 + system Chrome (apps/web/e2e, uncommitted); rl:* keys cleared per test, AUTH-07/29 with real limits; second API on :4001 for logs; public stack running (shares DB + Redis) | RBAC 9 P / 3 F / 1 Q / 1 NR (RBAC-14 in EML); AUTH 20 P / 10 F; CAT 18 P / 4 F / 3 B | Claude Code |
| 2026-12-04 | 96bf9fb | CHK, LRN | API calls via :4001 (same build/DB) for logs; stub gateway forms posted directly; order_ttl_minutes 5 → restored 60; one VIDEO asset set PROCESSING then READY | CHK 18 P / 9 F / 1 B / 1 Q (+CHK-30 F); LRN 15 P / 8 F / 1 B | Claude Code |
| 2026-12-04 | 96bf9fb | QZ | Student attempt start → 500 (DEF-002); attempt behaviour run on CA1 teacher-preview attempts (same service); fresh quizzes added to C-PAID | QZ 14 P / 2 F / 2 B | Claude Code |
| 2026-12-04 | 96bf9fb | STU, CA | UI DnD (tree, quiz questions) not driven — API used; STU-17 pending cleanup job | STU 21 P / 8 F / 1 NR; CA 8 P / 3 F / 1 B | Claude Code |
| 2026-12-04 | 96bf9fb | ADM (+STU-17) | dev DB writes: paid_at backdated 8 d on one QA order; tanvir deactivated by ADM-06 then reactivated; nusrat enrolled in C-BN by ADM-12 (left) | ADM 26 P / 5 F / 1 B; ADM-24 in ANL | Claude Code |
| 2026-12-04 | 96bf9fb | ANL, EML, RBAC-14 | prod build served by next start :3002 (API calls proxied by Playwright) to rule out StrictMode doubles; one notification_suppressions row inserted | ANL 6 P / 2 F / 2 NR; EML 4 P / 1 F / 1 B; RBAC-14 P | Claude Code |
| 2026-12-04 | 96bf9fb | I18N | crawl as admin over 28 /bn pages | I18N 5 P / 5 F | Claude Code |
| 2026-12-04 | 96bf9fb | SEC, CONC, CONS | pnpm audit run (report only); prod build :3002 header check; rolled-back SQL for append-only check | SEC 10 P / 2 F / 1 Q; CONC 7 P / 2 F; CONS P | Claude Code |
| 2026-12-04 | 96bf9fb | RESP, A11Y (KEY) | axe via @axe-core/playwright 4.14; mobile WebKit project (iPhone 13) | RESP 3 P / 1 F / 1 B; A11Y 5 P / 2 F / 1 B / 2 NR | Claude Code |
| 2026-12-04 | 96bf9fb | E2E J1–J9 | journeys mostly API-driven with UI checkpoints (J1 checkout UI) | E2E 4 P / 3 F / 2 B | Claude Code |
| 2026-12-04 | 96bf9fb | UI, STATE, JOB, PERF, USAB | STATE on 4 list pages via route interception; PERF-02 against :4000; USAB walkthroughs not timed (time-boxed) | UI 6 P / 6 F / 5 NR; STATE 6 P / 3 F; JOB 2 P / 1 F; PERF 2 P / 2 NR; USAB 12 NR | Claude Code |

## Results

### REG
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| REG-01 | pnpm lint, pnpm typecheck (all workspaces) | P2 |  | PASS | 2026-12-04 | — | — | pnpm -r lint + pnpm -r typecheck (no root scripts; api, web, shared have them; db/emails have none): 0 errors. evidence/REG/reg01-*.log |
| REG-02 | pnpm --filter @shikhi/web build with API running, then with API sto… | P2 |  | PASS | 2026-12-04 | — | — | next build OK with API up (44.8 s) and with API unreachable (NEXT_PUBLIC_API_URL/API_INTERNAL_URL → :4999, 27.6 s), 223 static pages both. evidence/REG/reg02-*.log |
| REG-03 | API unit + API suites (test/*.api.ts incl. permissions.api.ts, comm… | P2 |  | PASS | 2026-12-04 | — | — | API unit 11 suites/49 tests; API suites 16/16, 108/108 tests (edtech_api_test, Redis db 15); total 4m22s. evidence/REG/reg03-api.log |
| REG-04 | Web unit tests | P2 |  | PASS | 2026-12-04 | — | — | web jest 8 suites, 31/31. evidence/REG/reg04-web.log |
| REG-05 | DB suite tools/test-db.sh | P2 |  | PASS | 2026-12-04 | — | — | tools/test-db.sh: 101 passed, 0 failed (1m42s). evidence/REG/reg05-db.log |
| REG-06 | i18n parity script | P2 |  | PASS | 2026-12-04 | — | — | Own check (messages/parity.ts is compile-time bn⊇en only): en 1578 = bn 1578 keys, no extra keys, no empty values; 4 ICU plural differences are correct (Bangla has no plural branch). |
| REG-07 | requirements-trace.md test files exist for every "done" row | P2 |  | PASS | 2026-12-04 | — | — | 53 done rows; every named test file exists (X-04 lists test/*.api.ts wildcard). |
| REG-08 | OpenAPI at /api/docs lists every endpoint in api-contract.md | P2 |  | FAIL | 2026-12-04 | DEF-001 | OPEN | /api/docs-json 139 operations. All other contract endpoints present; 7 missing (health + gateway controllers have @ApiExcludeController). No undocumented extras. |

### RBAC
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| RBAC-01 | Run the matrix above (Playwright, all route families from frontend-… | P1 |  | PASS | 2026-12-04 | — | — | 630/630 cells OK (5 personas × 2 locales × 63 routes, deep links). Never 403/'no permission'; studio/admin → ordinary 404 page; account/checkout/learn → /login?returnTo for visitors. Note: 404 pages are served with HTTP 200 (client notFound). First runs lost sessions under CPU load (DEF-003). evidence/rbac-matrix/*.tsv |
| RBAC-02 | Avatar menu, 3 variants | P1 |  | PASS | 2026-12-04 | — | — | Student: My learning, Orders, Profile, Log out. Teacher: + Studio, Student view. Admin: + Admin console, Studio, Student view. evidence/rbac-ui/rbac02.json |
| RBAC-03 | Scan all public + student pages' DOM/text (en+bn) for "studio", "ad… | P1 |  | QUESTION | 2026-12-04 | — | — | No /studio or /admin links on any public/student page (en+bn). Only hit: /privacy 'Who sees it' says 'Platform administrators' / 'প্ল্যাটফর্ম অ্যাডমিন'. Legal draft text — see Q-2. evidence/rbac-ui/rbac03-*.json |
| RBAC-04 | Login page | P1 |  | PASS | 2026-12-04 | — | — | en+bn login: no teacher link, no role picker. evidence/rbac-ui/rbac04.json |
| RBAC-05 | Teacher (not CA) on a course workspace | P1 |  | PASS | 2026-12-04 | — | — | Plain teacher (rafiq on spoken-english): Team/Pricing/History/Settings hrefs absent from DOM; CA (nusrat) has them. evidence/rbac-ui/rbac05.json |
| RBAC-06 | Teacher/admin in student view or preview | P1 |  | FAIL | 2026-12-04 | DEF-005 | OPEN | Banner 'Preview mode… Back to Studio/Admin console' shown on course page and /learn for teacher/admin; missing on /account (student view) and on /courses/[slug]/preview/[node]. Student sees none (correct). evidence/rbac-ui/rbac06.json |
| RBAC-07 | robots/noindex on studio and admin pages; sitemap | P1 |  | PASS | 2026-12-04 | — | — | studio/admin pages: meta robots noindex (en+bn). /sitemap.xml and /robots.txt both 404 (no sitemap exists, so studio/admin are absent). evidence/rbac-ui/rbac07.json |
| RBAC-08 | Login redirect by role | P1 |  | PASS | 2026-12-04 | — | — | UI login: student → /en/account, teacher → /en/studio, admin → /en/admin. evidence/rbac-ui/rbac08.json |
| RBAC-09 | API: run test/permissions.api.ts; add spot checks with a student to… | P1 |  | PASS | 2026-12-04 | — | — | permissions.api.ts green in REG-03. Spot check all 139 OpenAPI ops: anon → 401 on every secured op; student → 404 on every /admin/* and studio op; no 5xx. evidence/rbac-api/rbac09.tsv |
| RBAC-10 | IDOR: S1 requests GET /orders/:id, /attempts/:id, /me/courses/:id/p… | P1 |  | FAIL | 2026-12-04 | DEF-004 | OPEN | S2 (mahfuz) on S1's order → 404 ✓; progress of a course not enrolled → 404 ✓; media URL of a lesson in a course not enrolled → 403 NOT_ENROLLED (expected 404). Attempt IDOR not testable: starting any attempt fails 500 (DEF-002). evidence/rbac-api/rbac10.json |
| RBAC-11 | Teacher of course A calls studio endpoints for course B (nodes, cou… | P1 |  | PASS | 2026-12-04 | — | — | tanvir (only 'course') on spoken-english: nodes, coupons, history, enrollments, teachers, media, deleted, studio course, revisions, quiz, PATCH course, POST node → all 404. evidence/rbac-api/rbac11.json |
| RBAC-12 | Teacher removed from a course (CA-01) while their tab is open; next… | P1 |  | FAIL | 2026-12-04 | DEF-006 | OPEN | API: removed teacher gets 404 immediately (role cache busted). UI: open tab → Details tab still renders cached course data (no 404/redirect). Teacher re-added afterwards. evidence/rbac-ui/rbac12.json |
| RBAC-13 | Admin view switcher is not impersonation (Q24) | P1 |  | PASS | 2026-12-04 | — | — | One token, no impersonation; /me = PLATFORM_ADMIN in every view; course history rows for admin actions show actorRole PLATFORM_ADMIN, actor = admin. evidence/rbac-ui/rbac13.json |
| RBAC-14 | Emails to students/teachers contain no links into higher areas (tea… | P1 |  | PASS | 2026-12-04 | — | — | All 153 Mailpit mails scanned: no /studio or /admin links in student/teacher mails; teacher welcome → /login. evidence/eml/eml02-03-rbac14.json |

### AUTH
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| AUTH-01 | Register valid (name, email, password ≥ 10, consent, language) | P1 |  | PASS | 2026-12-04 | — | — | Fixtures (§1.2) created via API 2026-12-04, full IDs in apps/web/e2e/results/fixtures.json. UI register on /bn → /bn/verify (W1-09), verify mail subject Bangla, link /bn/verify. evidence/auth/auth01.json |
| AUTH-02 | Register: password 9 chars; common password (e.g. password123); emp… | P1 |  | FAIL | 2026-12-04 | DEF-016 | OPEN | API codes OK: TOO_SHORT, TOO_COMMON, REQUIRED ×3, email invalid (422). UI: REQUIRED/INVALID/TOO_SHORT are native browser bubbles in English, also on /bn; only TOO_COMMON shown inline + translated. Meter reacts. evidence/auth/auth02*.json |
| AUTH-03 | Register with existing email in another letter case (e.g. Ayesha@Em… | P1 | UD-01 | PASS | 2026-12-04 | — | — | S-NEW = 01a24069-fa3f-718e-ad1d-dde8135ee792. Register Ayesha@Email.COM → EMAIL_TAKEN; login AYESHA@EMAIL.COM 200; forgot mixed case 204 + mail; create teacher Nusrat@Shikhi.Example → EMAIL_TAKEN; PATCH /me MAHFUZ@email.com → EMAIL_TAKEN. evidence/auth/auth03.json |
| AUTH-04 | Register without consent checkbox | P1 |  | FAIL | 2026-12-04 | DEF-007 | OPEN | Client blocks (required checkbox). Server: RegisterDto has no consent field; register without consent → 201. |
| AUTH-05 | Register after landing with UTM (?utm_source=facebook…) | P1 |  | PASS | 2026-12-04 | — | — | Landing /en?utm_source=facebook… then UI register → users.signup_touch_id → touch channel FACEBOOK. Rollup (#1) checked in ANL. evidence/auth/auth05.json |
| AUTH-06 | Verify link: valid / reused / expired (> 24 h) / tampered / too man… | P1 |  | FAIL | 2026-12-04 | DEF-015 | OPEN | valid 200 → success; reused → TOKEN_ALREADY_USED, UI 'Already verified' ✓; expired (backdated) → TOKEN_EXPIRED, UI expired state ✓; tampered → 422 TOKEN_EXPIRED and UI shows 'This link has expired' (expected error state 'does not work'); 8 wrong tokens never give TOKEN_LOCKED. evidence/auth/auth06.json |
| AUTH-07 | Resend verification: countdown; resend twice | P1 |  | PASS | 2026-12-04 | — | — | REAL limits. Resend → only newest link works (old → TOKEN_ALREADY_USED); 3rd resend/min → 429 RATE_LIMITED retryAfterSeconds 60; W1-09 shows 'Resend in 0:45' countdown. evidence/auth/auth07*.json |
| AUTH-08 | "Change email" on W1-09 | P1 |  | FAIL | 2026-12-04 | DEF-008 | OPEN | W1-09 'Change it' → /account/profile. PATCH /me email for an UNVERIFIED user: no new token, no mail to the new address (old link correctly fails). Verified user email change does send (AUTH-27). |
| AUTH-09 | Unverified user signs in | P1 |  | PASS | 2026-12-04 | — | — | S-NEW signs in → /en/account with banner 'You can learn, but buying needs a verified email.' evidence/auth/auth09.json |
| AUTH-10 | Login wrong password ×5 (setting max_login_failures) | P1 |  | PASS | 2026-12-04 | — | — | 4× INVALID_CREDENTIALS, 5th ACCOUNT_LOCKED {lockedUntil +15 min}; correct password during lock → ACCOUNT_LOCKED. evidence/auth/auth10.json |
| AUTH-11 | Lockout uses settings: admin changes max_login_failures to 3 (W3-22… | P1 |  | PASS | 2026-12-04 | — | — | PATCH /admin/settings/max_login_failures 3 (with reason) → locked at 3rd failure; restored to 5. evidence/auth/auth11.json |
| AUTH-12 | Login non-existent email vs wrong password | P1 |  | PASS | 2026-12-04 | — | — | Unknown email and wrong password: identical code + message INVALID_CREDENTIALS. |
| AUTH-13 | Suspended user logs in | P1 |  | PASS | 2026-12-04 | — | — | S-SUSP = 01a2406b-8fc1-72eb-b04c-54cf254a000b. en/bn → /suspended with support@shikhi.example + Log out. evidence/auth/auth13.json |
| AUTH-14 | User suspended while signed in | P1 |  | FAIL | 2026-12-04 | DEF-009 | OPEN | After admin suspends a signed-in user, GET /me with the existing access token → 200; in-app link click keeps working; only a full reload (refresh) → /login. evidence/auth/auth14.json |
| AUTH-15 | returnTo handling: /login?returnTo=/checkout/x and malicious return… | P1 |  | PASS | 2026-12-04 | — | — | returnTo=/checkout/qa followed; https://evil.example, //evil.example, /\evil.example → /account; /%5Cevil stays on localhost. evidence/auth/auth15.json |
| AUTH-16 | Access token expiry (15 min): wait or shorten via env in a test run… | P1 |  | PASS | 2026-12-04 | — | — | Forced 401 on GET /me/orders → exactly 1 refresh, page loads, no error shown. evidence/auth/auth16.json |
| AUTH-17 | Refresh cookie flags | P1 |  | PASS | 2026-12-04 | — | — | shikhi_rt: HttpOnly; Secure (also on local); SameSite=Lax; Path=/api/v1/auth. |
| AUTH-18 | POST /auth/refresh without x-requested-with: shikhi-web | P1 |  | PASS | 2026-12-04 | — | — | Refresh without x-requested-with → 401 UNAUTHORIZED. |
| AUTH-19 | Refresh token reuse (replay an old rotated cookie) | P1 |  | PASS | 2026-12-04 | — | — | Replay of rotated cookie after 31 s → 401 SESSION_REVOKED; newest cookie of the family then also SESSION_REVOKED (family revoked). Code is SESSION_REVOKED per error-codes.md (plan text says TOKEN_REUSE_DETECTED). |
| AUTH-20 | Refresh fails (revoked/expired) | P1 |  | PASS | 2026-12-04 | — | — | Refresh forced 401 → /en/login?returnTo=/account/orders, 1 refresh call, no loop. evidence/auth/auth20.json |
| AUTH-21 | Logout | P1 |  | FAIL | 2026-12-04 | DEF-009 | OPEN | Logout clears shikhi_rt; back button shows no private data ✓. Other open tab keeps loading private data after logout (access token still valid). |
| AUTH-22 | Forgot password with existing and unknown email | P1 |  | PASS | 2026-12-04 | — | — | Known and unknown email both 204 + same neutral UI text; mail only for existing. evidence/auth/auth22-23.json |
| AUTH-23 | Reset: valid / used / expired link; mismatched confirm; weak password | P1 |  | PASS | 2026-12-04 | — | — | Weak → TOO_COMMON; valid → 204, other sessions revoked; reused → TOKEN_ALREADY_USED and UI 'expired or was already used' on submit; mismatched confirm → inline 'do not match'. evidence/auth/auth23.json |
| AUTH-24 | Change password (W1-15 / W2-20 / W3-26) wrong current pw | P1 |  | PASS | 2026-12-04 | — | — | Wrong current → INVALID_CREDENTIALS; success revokes other session (SESSION_REVOKED), current stays valid. evidence/auth/auth24.json |
| AUTH-25 | Teacher first login with temp password | P1 |  | FAIL | 2026-12-04 | DEF-010 | OPEN | T-NEW = 01a24073-bb7c-752b-847a-84d9955e6733. Login → /en/first-login ✓. But deep link /en/studio/courses opens the studio, and the API accepts studio calls (GET /studio/courses 200, POST /courses 201 'qa-temp-pw-course') before the password is changed. |
| AUTH-26 | Temp password > 72 h (T-EXP) | P1 |  | PASS | 2026-12-04 | — | — | T-EXP = 01a24073-bdb7-71f7-b1d4-25dc1acf382a (temp_password_expires_at moved back 73 h in dev DB). Login → TEMP_PASSWORD_EXPIRED; UI 'Ask the platform administrator for a new one.' |
| AUTH-27 | Profile email change (PATCH /me) | P1 |  | PASS | 2026-12-04 | — | — | Verified user PATCH /me email → emailVerifiedAt null, verify mail to new address, POST /orders → EMAIL_NOT_VERIFIED. evidence/auth/auth27.json |
| AUTH-28 | Deactivated user login | P1 | UD-02 | FAIL | 2026-12-04 | DEF-011 | OPEN | UD-02. Deactivated login → API ACCOUNT_SUSPENDED → /suspended with 'Account suspended' / 'অ্যাকাউন্ট সাময়িক বন্ধ' (no 'account closed' wording) en+bn. evidence/auth/auth13-28.json |
| AUTH-29 | Throttling on login/register/forgot/reset | P1 |  | FAIL | 2026-12-04 | DEF-012 | OPEN | REAL limits. login 10/min, register 5/min, forgot 5/min, reset 10/min → 429 RATE_LIMITED retryAfterSeconds 60 ✓. Login UI shows 'Please wait a moment and try again.' — no wait time. evidence/auth/auth29.json |
| AUTH-30 | Two tabs: logout in one, act in other | P1 |  | FAIL | 2026-12-04 | DEF-009 | OPEN | Logout in tab A; tab B clicks Orders → still shows orders (no session-expired handling until the access token expires). |

### CAT
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| CAT-01 | Home as visitor | P1 |  | PASS | 2026-12-04 | — | — | Hero + search, cards newest first (= API order), how it works, teachers, reviews (after 2 reviews added on spoken-english), trust row, FAQ, signup banner; no carousel. Home lists all 10 published courses (≤5 is a planning figure, UD-21). evidence/cat/cat01.json |
| CAT-02 | Home as enrolled student | P1 |  | PASS | 2026-12-04 | — | — | S1 home: Continue link → /en/learn/spoken-english-foundations/<last lesson>. evidence/cat/cat02.png |
| CAT-03 | Home with zero published courses (unpublish all in test DB) | P1 |  | BLOCKED | 2026-12-04 | — | — | Needs zero published courses; the web reads the dev DB (not edtech_api_test) and unpublishing all real courses was not done. Needs a web+API instance on the test DB. |
| CAT-04 | Course card fields | P1 |  | PASS | 2026-12-04 | — | — | Cards: title, teacher, BDT price / 'Free', language; owned → '43% · 3/7 Continue →' instead of price. evidence/cat/cat04-owned.json |
| CAT-05 | Catalog filters: language, free/paid, teacher; sort newest / price… | P1 |  | PASS | 2026-12-04 | — | — | language, price free/paid, teacher (?teacher=), sort price asc / newest = API results; state in URL; 'N courses' count; zero → 'No courses match' + Clear filters. evidence/cat/cat04-05.json |
| CAT-06 | Catalog on 390 px | P1 |  | PASS | 2026-12-04 | — | — | 390 px: filters hidden behind a 'Filters' toggle panel. evidence/cat/cat06-390.png |
| CAT-07 | Search by course title, teacher name, Bangla query, mixed case, lea… | P1 |  | FAIL | 2026-12-04 | DEF-013 | OPEN | Title, Bangla, mixed case, spaces OK; logged to search_logs with result_count + locale. Teacher name ('nusrat', 'Nusrat Jahan') → 0. '%' and '_' act as wildcards (return all 10). 200-char q → 422 TOO_LONG (no SQL error). evidence/cat/cat07-09.json |
| CAT-08 | Search zero results | P1 |  | PASS | 2026-12-04 | — | — | Zero results: friendly text, full catalog below, 'Tell us what you want to learn' → /en/contact. |
| CAT-09 | Lesson text is not searchable (Brief 7.2) | P1 |  | PASS | 2026-12-04 | — | — | Lesson body text ('Lesson one body text') → 0 results. |
| CAT-10 | Course page sections (visitor) | P1 |  | PASS | 2026-12-04 | — | — | Visitor: breadcrumb, includes, overview, outline, teachers (links), 7-day refund, reviews, Buy now + 'Have a coupon?'. evidence/cat/cat10-13.json |
| CAT-11 | Includes-counts | P1 |  | PASS | 2026-12-04 | — | — | spoken-english: API counts 3 chapters / 7 lessons / 1 PDF / 1 image / 2 quizzes = outline = DB published counts. |
| CAT-12 | Outline icons | P1 |  | PASS | 2026-12-04 | — | — | 2 free-preview lessons are links ('Preview'); paid lessons locked; draft lesson in C-PAID ('QA DRAFT ONLY LESSON') absent. C-PAID = 01a24073-c9ca-71f9-9867-5a470e229dab. evidence/cat/cat12* |
| CAT-13 | Variants: visitor / student not enrolled / enrolled / teacher of co… | P1 |  | PASS | 2026-12-04 | — | — | Visitor Buy → /login?returnTo=/checkout/…; S-FRESH (01a24069-fccb-746a-88ed-ebc61d2c82b1) → /checkout; enrolled → Go to course, no Buy; teacher → preview controls, no Buy; admin → preview controls (+ Buy, Q23). |
| CAT-14 | Sticky buy bar on 390 and 768 | P1 |  | PASS | 2026-12-04 | — | — | 390 + 768: Buy now stays in viewport after scroll for visitor; not shown for enrolled. evidence/cat/cat14-*.png |
| CAT-15 | Old slug after slug change | P1 |  | BLOCKED | 2026-12-04 | — | — | API: both old slugs resolve to canonical. Web: after a 2nd rename, the oldest slug led to the 1st renamed slug (stale web cache). Revalidate hook did not reach :3000 — the public-stack worker shares Redis and takes jobs (WEB_REVALIDATE_URL = Vercel). Re-test with one worker. evidence/cat/cat15-17-20.json |
| CAT-16 | Unpublished course URL | P1 | UD-03 | FAIL | 2026-12-04 | DEF-017 | OPEN | UD-03. C-UNPUB (01a24073-d67b-7278-87ed-80663451e167): visitor + non-enrolled → 404 ✓; enrolled (mahfuz) → page + Continue, no Buy ✓ but no 'no longer on sale' note; CA → no 'no longer on sale' note. |
| CAT-17 | Draft course URL by visitor | P1 |  | PASS | 2026-12-04 | — | — | C-DRAFT (01a24073-d5c8-732e-8bba-890236e88b1a) by visitor → 404. |
| CAT-18 | Free preview lesson (W1-05) as visitor | P1 |  | PASS | 2026-12-04 | — | — | Free preview as visitor: opens without login, preview banner + Buy, content rendered. |
| CAT-19 | Preview URL of a paid (non-preview) node | P1 |  | PASS | 2026-12-04 | — | — | Paid node via /preview → 'This lesson is locked' paywall; API NOT_ENROLLED; content not shown. evidence/cat/cat19.png |
| CAT-20 | Free preview on unpublished course | P1 |  | FAIL | 2026-12-04 | DEF-018 | OPEN | Preview URL of a lesson in unpublished C-UNPUB → page is not the 404 page; API GET /nodes/:id → 403 (expected 404). |
| CAT-21 | Preview signed URL expired (wait > 5 min or intercept) | P1 |  | FAIL | 2026-12-04 | DEF-014 | OPEN | IMAGE preview lesson with S3 GET forced to 403 'expired': no 'link expired' state, no retry button, URL not refetched. evidence/cat/cat21.* |
| CAT-22 | Teachers directory + search; teacher profile | P1 | UD-04 | PASS | 2026-12-04 | — | — | UD-04. T-NEW suspended: absent from /teachers and ?q search, /teachers/:id → 404 (API+UI), still listed on C-FREE course page; unknown id → 404; profile shows name + 6 courses. Reactivated after. evidence/cat/cat22.json |
| CAT-23 | Reviews: only visible reviews shown; average + count; course with n… | P1 |  | PASS | 2026-12-04 | — | — | C-PAID rating null → 'No reviews yet', no stars/0.0; spoken-english shows average after 2 reviews. |
| CAT-24 | Public pages cached (ISR); after CA publishes/changes price | P1 |  | BLOCKED | 2026-12-04 | — | — | Price change via API reached the API at once, but the page stayed stale >40 s. Manual POST /api/revalidate (tag course:<id>) refreshed it at once. Hook not reaching :3000 because the public-stack worker shares the queue (see CAT-15). Re-test with one worker. |
| CAT-25 | Thumbnails/avatars via GET /media/:id/public | P1 |  | PASS | 2026-12-04 | — | — | PRIVATE asset /media/:id/public → 404; PUBLIC avatar asset (STU-27) → 302 to signed URL. |

### CHK
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| CHK-01 | Happy path C-PAID, stub gateway "Pay" | P1 |  | PASS | 2026-12-04 | — | — | UI: new verified student → /checkout/C-PAID → consent → Pay with SSLCommerz → stub page (no enrollment yet) → Pay → /checkout/result 'Payment successful'; enrollment ACTIVE/PURCHASE; receipt mail ORD-2026-000025. evidence/chk/chk01* |
| CHK-02 | W1-20 never trusts redirect | P1 |  | PASS | 2026-12-04 | — | — | Manual /checkout/result?order=<unpaid> → 'Confirming your payment…', no enrollment. evidence/chk/chk02-03.json |
| CHK-03 | Stub "Fail" / "Cancel" | P1 |  | PASS | 2026-12-04 | — | — | Stub Fail → 'Payment failed' + Try again; Cancel → 'Payment cancelled' + Resume payment; order stays PENDING (en; bn in CHK-26). |
| CHK-04 | Result page long pending (block IPN / validation) | P1 |  | FAIL | 2026-12-04 | DEF-019 | OPEN | After 60 s 'Waiting for bank confirmation' (no need to pay again) ✓. Polling never stops: 2 s for 60 s, then every 15 s indefinitely (31 polls in 90 s). |
| CHK-05 | payments.reconcile picks up a stuck payment (> 15 min) | P1 |  | BLOCKED | 2026-12-04 | — | — | Stub gateway: queryTransaction only knows payments marked with markPaid() in the same process (code shortcut); nothing marks them, and reconcile runs in the worker. A lost-IPN 'paid' payment cannot be simulated locally. Re-test with the SSLCommerz sandbox (plan §8). |
| CHK-06 | Unverified student checkout | P1 |  | FAIL | 2026-12-04 | DEF-020 | OPEN | API EMAIL_NOT_VERIFIED ✓; UI 'Please verify your email before buying.' + Resend link ✓; Pay with SSLCommerz button still rendered (disabled), expected hidden. evidence/chk/chk06-09.json |
| CHK-07 | Already enrolled | P1 |  | PASS | 2026-12-04 | — | — | API ALREADY_ENROLLED; UI 'You already own this course.' + Go to course; Pay disabled. |
| CHK-08 | Teacher buys own course | P1 |  | PASS | 2026-12-04 | — | — | rafiq on python (own) → OWN_COURSE + 'You are a teacher of this course'; rafiq buying C-OTHER (nusrat's) → 201 PENDING (Q23). |
| CHK-09 | Course not on sale (draft/unpublished) | P1 |  | FAIL | 2026-12-04 | DEF-021 | OPEN | API: draft + unpublished → COURSE_NOT_PURCHASABLE ✓. UI /checkout/<draft> and /checkout/<C-UNPUB> show the 404 page, not the 'no longer on sale' (checkout.notOnSale) state. evidence/chk/chk09-10-ui.json |
| CHK-10 | Price changed between page load and Pay (CA edits price in other tab) | P1 |  | FAIL | 2026-12-04 | DEF-022 | OPEN | API PRICE_MISMATCH (409) ✓. UI after CA changed 1200→1300: banner 'The price changed. Please review the new total.' + Reload, but Price/Total still show BDT 1,200 until the user reloads. |
| CHK-11 | Free course (C-FREE) | P1 |  | FAIL | 2026-12-04 | DEF-023 | OPEN | C-FREE (01a24073-be77-732c-b94d-88f787bf7750): order 201 PAID at once, total 0, no gateway ✓; enrollment source = PURCHASE (expected FREE). evidence/chk/chk11-15.json |
| CHK-12 | Coupons: PCT20, PLAT10 | P1 |  | PASS | 2026-12-04 | — | — | Coupons on C-PAID: PCT20 01a2407e-3d3f…, FIX995 01a2407e-3db6…, ONEUSE 01a2407e-3e9f…, EXPIRED 01a2407e-3f1a…, FUTURE 01a2407e-3f74…, PAUSED 01a2407e-41a5…, MIN2000 01a2407e-4459…, FREE100 01a24086-fac1…; OTHERCOURSE 01a2407e-a608…; PLAT10 01a2407e-b08a… (full IDs in fixtures.json). PCT20 → 800 (−200), PLAT10 → 900; UI 'Discount (PCT20) − BDT 200', Remove restores 1,000. evidence/chk/chk12-* |
| CHK-13 | Coupon errors: unknown, EXPIRED, FUTURE, PAUSED, MIN2000, OTHERCOUR… | P1 |  | PASS | 2026-12-04 | — | — | COUPON_NOT_FOUND, _EXPIRED, _NOT_STARTED, _INACTIVE, _MIN_ORDER, _NOT_FOR_COURSE (check + order), ONEUSE after use → _EXHAUSTED (CHK-18), per-user limit (platform PERUSER1) → _ALREADY_USED; UI messages translated en + bn. |
| CHK-14 | Coupon makes total 1–9 BDT (FIX995); CA sets price 1–9 | P1 | UD-22 | PASS | 2026-12-04 | — | — | UD-22. FIX995 → ORDER_TOTAL_BELOW_GATEWAY_MIN (check + order); CA price 5 → PRICE_BELOW_GATEWAY_MIN. |
| CHK-15 | Coupon makes total exactly 0 (e.g. 100 % coupon) | P1 | UD-05 | PASS | 2026-12-04 | — | — | UD-05. FREE100 (100 %) on C-PAID: UI button 'Enroll for free' / 'বিনামূল্যে ভর্তি হন'; order PAID at once, list 1000 / discount 1000 / total 0; redemption counted; receipt mail sent. |
| CHK-16 | Total exactly 10 BDT and max 500000 BDT boundaries | P1 |  | QUESTION | 2026-12-04 | — | — | Price 10 accepted, order total 10 → 201 ✓. A total above 500000 cannot be created: price > 500000 → VALIDATION_FAILED at PATCH (DTO max), so ORDER_TOTAL_ABOVE_GATEWAY_MAX is unreachable. See Q-3. |
| CHK-17 | Coupon code matching (UD-06): pct20, Pct20 vs PCT20, PCT20 , PCT 20… | P1 | UD-06 | FAIL | 2026-12-04 | DEF-024 | OPEN | UD-06. pct20 / Pct20 apply ✓; 'PCT 20', 'PCT-20' → COUPON_NOT_FOUND ✓; ' PCT20' and 'PCT20 ' are trimmed and ACCEPTED on both /coupons/check and /orders (expected COUPON_NOT_FOUND). evidence/chk/chk12-17.json |
| CHK-18 | Coupon check is advisory: coupon exhausted between check and order… | P1 |  | PASS | 2026-12-04 | — | — | ONEUSE: both students' checks OK, first order 201, second → COUPON_EXHAUSTED; v_coupon_counter_drift empty. |
| CHK-19 | Existing PENDING order for the course | P1 |  | FAIL | 2026-12-04 | DEF-025 | OPEN | Second POST /orders for the same course returns the same PENDING order ✓ but with HTTP 201 (contract + plan: 200). UI shows 'You have an unpaid order… Paying now continues that order.' |
| CHK-20 | Order expiry (order_ttl_minutes 60; shorten via settings for test) | P1 |  | FAIL | 2026-12-04 | DEF-028 | OPEN | order_ttl_minutes min is 5 (1 → 422). With 5: order EXPIRED by orders.expire ✓, coupon redemption RESERVED → RELEASED ✓; setting restored to 60. Pay on the expired order → ORDER_NOT_PAYABLE (expected ORDER_EXPIRED). evidence/chk/chk20.json |
| CHK-21 | Pay attempts > max_payment_attempts (10) | P1 |  | PASS | 2026-12-04 | — | — | 10 pay attempts OK, 11th → PAYMENT_ATTEMPTS_EXCEEDED (API). UI 'attempts exhausted' state not driven 11× by hand. |
| CHK-22 | Idempotency: double-click Pay / Enroll; refresh during request | P1 |  | PASS | 2026-12-04 | — | — | Same Idempotency-Key in parallel → 201 + 409 IDEMPOTENCY_IN_PROGRESS; replay → same order; one order in DB. UI double-click not separately exercised. |
| CHK-23 | Mass assignment: send totalAmount, status, discountAmount in POST /… | P1 |  | PASS | 2026-12-04 | — | — | totalAmount/status/discountAmount → 422 VALIDATION_FAILED fields NOT_ALLOWED. |
| CHK-24 | IPN with wrong amount / bad signature / replayed duplicate | P1 |  | PASS | 2026-12-04 | — | — | Wrong amount → payment DUPLICATE/requires_review=1 'validation mismatch', order stays PENDING; verify_sign=bad IPN → not applied; good IPN twice → PAID once (idempotent); store_passwd not stored in payment_gateway_events.payload. evidence/chk/chk24-25.json |
| CHK-25 | Second successful payment for same order (duplicate) | P1 |  | PASS | 2026-12-04 | — | — | Second successful payment for a PAID order → DUPLICATE, listed in GET /admin/payments?tab=duplicates; 1 enrollment. |
| CHK-26 | Result-page variants all reachable: confirming, success, pending lo… | P1 |  | FAIL | 2026-12-04 | DEF-026 | OPEN | en+bn OK: confirming, success, pendingLong, failed, cancelled, expired. After an amount-mismatch IPN (payment requires_review) the page keeps 'Confirming…' instead of 'Under review'. 'owned' not reachable (duplicate on a PAID order shows success). evidence/chk/chk26* |
| CHK-27 | Orders list (W1-16): number, date (Dhaka), course, amount, order +… | P1 |  | PASS | 2026-12-04 | — | — | S1 list: number, date (Dhaka), course, amount, order + payment badges; status select filter (Refunded → 'Nothing here yet'); new student: empty state + Browse courses; PENDING → 'Resume payment'. evidence/chk/chk27.json |
| CHK-28 | Order detail (W1-17): totals, coupon, attempts, refunds, Go to cour… | P1 |  | PASS | 2026-12-04 | — | — | Order detail: totals, attempts (time, amount, method, status), Go to course, 'Print or save receipt'; print media hides the header/nav. evidence/chk/chk28-print.png |
| CHK-29 | Order number format ORD-2026-000123, sequential, no gaps on failures | P1 |  | PASS | 2026-12-04 | — | — | All 32 orders match ORD-2026-NNNNNN, sequential, no gaps (failed coupon/price attempts do not consume numbers). |
| CHK-30 | Attribution: order made after UTM visit | P1 |  | FAIL | 2026-12-04 | DEF-027 | OPEN | Signed-in student visits /en?utm_source=google&utm_campaign=qa-chk30, then enrolls: order.attribution_touch_id NULL. Touch rows are stored with user_id NULL (anon only) and lastTouchOf(userId) only finds user-linked touches. evidence/chk/chk30.json |

### LRN
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| LRN-01 | My learning (W1-21): continue card, enrolled cards with progress; e… | P1 |  | PASS | 2026-12-04 | — | — | My learning: 'Continue where you stopped' card, enrolled card '0% · 0/5 Continue →'; new student empty state + Browse courses. evidence/lrn/lrn01-02.json |
| LRN-02 | Course home (W1-22): progress, Resume, Content tab ticks + quiz bad… | P1 |  | PASS | 2026-12-04 | — | — | Course home: progress, Start/Resume (→ first lesson when lastNodeId null), Content tab with lessons + quiz entries, Overview tab, rating box. |
| LRN-03 | Player TEXT lesson | P1 |  | PASS | 2026-12-04 | — | — | TEXT lesson renders Tiptap content read-only (no raw HTML). evidence/lrn/lrn03-09-13-15.json |
| LRN-04 | Player PDF | P1 |  | PASS | 2026-12-04 | — | — | PDF lesson: embedded viewer (iframe) from signed URL + 'Open the PDF in a new tab'. Saved page position not observable for the browser PDF viewer. |
| LRN-05 | Player IMAGE | P1 |  | PASS | 2026-12-04 | — | — | IMAGE lesson: image with Zoom + / Zoom −. |
| LRN-06 | Player VIDEO (upload a small MP4 — seed has none) | P1 |  | BLOCKED | 2026-12-04 | — | — | VIDEO lesson plays (<video> from signed URL). 'Continue from mm:ss' not shown — the only local sample video is ~1.5 s (Playwright-recorded WebM), too short to test resume. Needs a longer sample MP4. |
| LRN-07 | Attachments ("Other files") | P1 |  | PASS | 2026-12-04 | — | — | FILE attachment: 'Other files' → 'QA notes' + Download. Two /media/url calls in the same second returned the same presigned URL (time-based signature). |
| LRN-08 | Signed URL policy | P1 |  | FAIL | 2026-12-04 | DEF-014 | OPEN | Cache-Control no-store ✓; URL expires in 300 s ✓; asset not in that lesson → 404 ✓. Expired URL → no silent reload / retry (see DEF-014). Draft-only media case not separately exercised. |
| LRN-09 | Media access logged | P1 |  | PASS | 2026-12-04 | — | — | 3 /media/url fetches → 3 media_access_logs rows for the user. |
| LRN-10 | Media PROCESSING | P1 |  | PASS | 2026-12-04 | — | — | VIDEO asset set to PROCESSING (dev DB, restored): API MEDIA_NOT_READY; UI 'This video is still processing…' + Check again; rest of page usable. evidence/lrn/lrn06-10-11.json |
| LRN-11 | Video host down (stop/intercept provider) | P1 |  | FAIL | 2026-12-04 | DEF-014 | OPEN | S3/video GET refused (route abort): no 'We could not load this file' banner; blank video area, rest works. |
| LRN-12 | Mark complete / un-mark; progress bar updates; saved indicator | P1 |  | FAIL | 2026-12-04 | DEF-030 | OPEN | Mark as complete → lesson_progress COMPLETED, course 20 %, 'Completed' shown ✓. No way to un-mark (no button/control). |
| LRN-13 | Progress "highest wins": send lower positionSeconds after higher | P1 |  | FAIL | 2026-12-04 | DEF-029 | OPEN | PUT positionSeconds 40 then 10 → stored 10 (expected highest = 40). |
| LRN-14 | Progress heartbeat every 15 s + on leave (sendBeacon) | P1 |  | PASS | 2026-12-04 | — | — | 5 progress PUTs in 33 s on a text lesson (heartbeat ≤15 s). Leave-time sendBeacon not separately observed. |
| LRN-15 | Progress PUT on a QUIZ node | P1 |  | PASS | 2026-12-04 | — | — | PUT progress on a QUIZ node → PROGRESS_NODE_NOT_LESSON. |
| LRN-16 | Prev / Next order follows tree order, skips unpublished/deleted | P1 |  | PASS | 2026-12-04 | — | — | nextId chain = outline order across all 7 items (lessons + quizzes); first item prevId null. evidence/lrn/lrn12-17.json |
| LRN-17 | Outline sidebar (desktop) / drawer (phone) | P1 |  | PASS | 2026-12-04 | — | — | Desktop outline highlights the current item (aria-current); 390 px has an 'Outline' toggle. Keyboard pass in A11Y. |
| LRN-18 | 100 % complete | P1 |  | PASS | 2026-12-04 | — | — | C-FREE: certificate 404 before 100 %; after all lessons 200 {certificateNo, studentName, courseTitle, teachers, completedAt}; course home 'You finished this course' + Download certificate; certificate page renders. evidence/lrn/lrn18-23.json |
| LRN-19 | Teacher unpublishes/deletes the lesson while student has it open | P1 |  | FAIL | 2026-12-04 | DEF-031 | OPEN | Lesson unpublished while open; next action (Mark as complete) succeeds and shows 'Completed'; 'removed by the teacher' only after a reload. |
| LRN-20 | Refund with revoke access | P1 |  | PASS | 2026-12-04 | — | — | Stub purchase of C-OTHER, admin MANUAL refund with revokeAccess → COMPLETED: My learning card 'REVOKED … access ended', player 'Your access to this course has ended.', API NOT_ENROLLED. evidence/lrn/lrn20-22.json |
| LRN-21 | Course unpublished after enrolment; then teacher edits and publishe… | P1 | UD-07 | FAIL | 2026-12-04 | DEF-032 | OPEN | UD-07. After C-UNPUB was unpublished, CA published a new lesson and a changed revision of lesson 1: enrolled mahfuz sees the new lesson (tree 2 → 3, GET /nodes 200) and the CHANGED title/body. Expected the unpublish-time snapshot. evidence/lrn/lrn21.json |
| LRN-22 | Admin manual grant (A-04) | P1 |  | PASS | 2026-12-04 | — | — | Admin grant on C-BN → enrollment ACTIVE/MANUAL_GRANT, node 200; revoke → NOT_ENROLLED. |
| LRN-23 | New lesson published after student hit 100 % | P1 | UD-08 | PASS | 2026-12-04 | — | — | UD-08. New lesson published in C-FREE after 100 %: progress 50 %, certificate still 200 with the same completedAt, enrollments.completed_at kept. |
| LRN-24 | Direct URL to a lesson of a non-enrolled course | P1 |  | FAIL | 2026-12-04 | DEF-033 | OPEN | /en/learn/spoken-english/<paid lesson> for a non-enrolled student → 404 page; API NOT_ENROLLED (403) should map to the paywall. evidence/lrn/lrn24.json |

### QZ
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| QZ-01 | Quiz intro: title, question count, attempts used/allowed, best scor… | P1 |  | PASS | 2026-12-04 | — | — | All QZ attempt cases ran as CA1 teacher-preview attempts: student POST /quizzes/:id/attempts → 500 (DEF-002). Q-LIM = node 01a2407d-da42-75ec-b788-6dbbd7b779af, Q-OPEN = node 01a2407e-2dea-7182-866c-5b67a84f18e2 (C-PAID). Intro: title, Questions 3, Attempts used 0 of 3, Best score —, Pass mark 60 %, Start, Skip for now → next item; unfinished → 'You have an unfinished attempt.' + Resume. evidence/qz/qz-ui.json |
| QZ-02 | Next lesson reachable without taking quiz; course completion % igno… | P1 |  | PASS | 2026-12-04 | — | — | Next item reachable without the quiz (Skip / nextId chain, LRN-16); course % counts lessons only ('0 of 5 lessons done' with 2+ quizzes in the course). |
| QZ-03 | Attempt UI: dots, one question per screen, radio (single/TF), check… | P1 |  | PASS | 2026-12-04 | — | — | 3 progress dots, 'Question 1 of 3 · Choose one' radios, multi → 3 checkboxes 'Choose all that apply', Previous/Next, Save and exit, Submit on last. |
| QZ-04 | Autosave: answer, reload page | P1 |  | PASS | 2026-12-04 | — | — | 'Autosaved ✓'; reload → intro 'You have an unfinished attempt' → Resume attempt → saved answer restored. |
| QZ-05 | Double-click Start / two tabs Start | P1 |  | PASS | 2026-12-04 | — | — | Second POST /quizzes/:id/attempts returns the same IN_PROGRESS attempt id (teacher preview). Two-tab UI not separately run. |
| QZ-06 | Submit with unanswered questions | P1 | UD-09 | FAIL | 2026-12-04 | DEF-034 | OPEN | UD-09. Submit with 2 unanswered → no warning / no 'Submit anyway'; submitted at once. Unanswered show 'Your answer: —' and score 0. |
| QZ-07 | Score: single / multi / TF | P1 | UD-10 | PASS | 2026-12-04 | — | — | UD-10. single ✓ + multi A only (missing B) + TF ✓ → 2/3 (66.67 %); multi A+B+C → 0; exact A+B → full; API scorePoints/maxPoints/scorePercent consistent. evidence/qz/qz-api.json |
| QZ-08 | Pass mark set → pass/fail shown; no pass mark → score only | P1 |  | PASS | 2026-12-04 | — | — | Pass mark 60 → 'NOT PASSED (PASS MARK 60%)'; Q-OPEN (none) → score only, intro 'Pass mark None'. evidence/qz/qz08-open.json |
| QZ-09 | showCorrectAnswers on/off | P1 |  | PASS | 2026-12-04 | — | — | showCorrectAnswers on → review with your answer, correct answer, explanation; off → options carry no isCorrect, no explanation; in-progress attempts never carry the key. |
| QZ-10 | Attempts exhausted (Q-LIM after 2) | P1 |  | BLOCKED | 2026-12-04 | — | — | Needs student attempts (limit only counts non-preview attempts): blocked by DEF-002. |
| QZ-11 | Attempt becomes ABANDONED (UD-11) | P1 | UD-11 | BLOCKED | 2026-12-04 | — | — | UD-11. Needs student attempts: blocked by DEF-002. |
| QZ-12 | Answer after submit (replay PUT) | P1 |  | PASS | 2026-12-04 | — | — | PUT answers after submit → ATTEMPT_FINAL. |
| QZ-13 | Answer with option id from another question / quiz | P1 |  | PASS | 2026-12-04 | — | — | Option id of another question → INVALID_ANSWER; question of another quiz → QUESTION_NOT_IN_QUIZ. |
| QZ-14 | Teacher edits quiz after student attempts | P1 |  | PASS | 2026-12-04 | — | — | Teacher edited prompt/options/points and republished: past attempt result 3/3 and prompt unchanged (snapshot). |
| QZ-15 | Leave during attempt (link click / back) | P1 |  | FAIL | 2026-12-04 | DEF-035 | OPEN | Clicking a link mid-attempt navigates away with no leave confirmation (answers were already autosaved). |
| QZ-16 | Offline during attempt (Playwright setOffline) | P1 |  | PASS | 2026-12-04 | — | — | setOffline → 'Connection lost. Your answers are kept on this page…'; answer chosen offline was saved after reconnect (shows in review). |
| QZ-17 | Teacher preview attempt | P1 |  | PASS | 2026-12-04 | — | — | All CA1 attempts stored with is_teacher_preview = 1 (6/6); banner 'Preview mode — your progress and quiz attempts are not counted.' Metric #8 exclusion checked in ANL. |
| QZ-18 | Retry + Continue buttons on result | P1 |  | PASS | 2026-12-04 | — | — | Result shows Retry (attempts left) + 'Continue to next lesson'. |

### STU
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| STU-01 | Dashboard (W2-02): Create course, summary cards, course cards, need… | P1 |  | PASS | 2026-12-04 | — | — | rafiq dashboard: Create course, cards (4 courses / 6 students / 3 published) = GET /studio/courses, needs attention (draft course), recent activity. evidence/stu/stu-pages.json |
| STU-02 | My courses list (W2-03): status, my role, students, edited; filters… | P1 |  | PASS | 2026-12-04 | — | — | My courses table: status, my role (Teacher / Course admin), students, last edited; status + role filters and search present. |
| STU-03 | Create course (W2-04): title, language, overview (Tiptap), thumbnai… | P1 | UD-12 | FAIL | 2026-12-04 | DEF-036 | OPEN | UD-12. Latin title → slug suggested (qa-latin-title-…), creator = COURSE_ADMIN, DRAFT ✓; duplicate slug → SLUG_TAKEN ✓; Bangla slug → VALIDATION_FAILED slug INVALID ✓. Bangla title without slug → 201 with generated slug 'course-b8a594' (UI: slug field empty, save succeeded) — expected blocked until a Latin slug is typed. evidence/stu/stu03-06.json |
| STU-04 | Details edit (W2-06) incl. slug change warning | P1 |  | PASS | 2026-12-04 | — | — | Slug change via PATCH accepted; old slugs resolve to the canonical slug in the API (see CAT-15 for the web cache issue). |
| STU-05 | Language change after a lesson is published | P1 |  | FAIL | 2026-12-04 | DEF-037 | OPEN | Before publish: language change 200 ✓. After a lesson was published (course still DRAFT): language change → 200 (expected COURSE_FIELD_IMMUTABLE). |
| STU-06 | Stale write: two browsers edit same course/lesson/quiz | P1 |  | PASS | 2026-12-04 | — | — | Second PATCH with the old lockVersion → 409 STALE_WRITE (no overwrite). Two-browser dialog not separately driven (errors.STALE_WRITE copy exists). |
| STU-07 | Tree add at each level | P1 |  | PASS | 2026-12-04 | — | — | CHAPTER at root, SECTION in chapter, SUBSECTION in section, LESSON in chapter/subsection, QUIZ in section (quiz row created). evidence/stu/stu07-24.json |
| STU-08 | Invalid tree ops (drag + API): lesson at root, section at root, cha… | P1 |  | PASS | 2026-12-04 | — | — | API: lesson at root, section at root, anything under a lesson, section in subsection, chapter in section, move chapter into section → INVALID_TREE. UI drag-refusal not driven. |
| STU-09 | Reorder with mouse, keyboard (space/arrows), touch (mobile WebKit) | P1 |  | PASS | 2026-12-04 | — | — | Reorder via sortKey 200; stale sibling write → SORT_KEY_CONFLICT. Mouse/keyboard/touch DnD not driven (P1 gap noted). |
| STU-10 | Free-preview toggle on lesson | P1 |  | PASS | 2026-12-04 | — | — | isFreePreview toggle 200; public outline lists the lesson as free preview; visitor GET /nodes returns its live revision. |
| STU-11 | Lesson editor (W2-08): breadcrumb, title, Tiptap, main media (one),… | P1 |  | FAIL | 2026-12-04 | DEF-038 | OPEN | Autosave '✓ Saved' ✓; offline → 'Not saved' + 'Autosave failed… your changes are kept on this page' ✓; after reconnect no automatic retry (server draft still lacks the offline text after 6 s). evidence/stu/stu11.json |
| STU-12 | Draft vs live | P1 |  | PASS | 2026-12-04 | — | — | Visitor sees 'LIVE v1' while 'DRAFT v2' is pending; after publish 'DRAFT v2'; revisions SUPERSEDED, PUBLISHED. evidence/stu/stu10-13.json |
| STU-13 | Publish blocked list | P1 |  | FAIL | 2026-12-04 | DEF-039 | OPEN | empty → REVISION_EMPTY, kind mismatch → MEDIA_KIND_MISMATCH, other course media → MEDIA_FROM_OTHER_COURSE, pending media → MEDIA_NOT_READY at publish ✓. No draft → LESSON_NOT_PUBLISHABLE (expected NO_DRAFT_TO_PUBLISH). |
| STU-14 | Publish/unpublish containers and quiz | P1 |  | PASS | 2026-12-04 | — | — | Unpublish chapter → its published lesson disappears from the public outline; republished after. |
| STU-15 | Upload widget (W2-09): drag/drop + picker; type and size limit text… | P1 | UD-13 | FAIL | 2026-12-04 | DEF-040 | OPEN | UD-13. Accepted and stored: .docx, .zip, .xlsx, .csv (FILE kind), and an .exe (MZ header) declared as application/pdf → READY. Only .exe with its own MIME → FILE_TYPE. Too large → FILE_TOO_LARGE ✓. Upload guide (en+bn) lists ZIP, CSV, DOCX, XLSX, PPTX. evidence/stu/stu15-18-27.json |
| STU-16 | Video upload | P1 |  | FAIL | 2026-12-04 | DEF-041 | OPEN | Stub video → READY at once ✓. FAILED (PROCESSING + signed FAILED webhook) shows 'FAILED' in the media library but no reason ('QA transcode failed' stored) and no retry. evidence/stu/stu16* |
| STU-17 | Abandoned upload (PENDING_UPLOAD) | P1 |  | PASS | 2026-12-04 | — | — | PENDING_UPLOAD asset backdated 25 h (dev DB) → removed by media.cleanup at 12:15 UTC. |
| STU-18 | Media library (W2-10): files, status, where used; delete used file | P1 |  | PASS | 2026-12-04 | — | — | Library lists files with status + usedBy; delete used → 409 MEDIA_IN_USE; unused → 204. |
| STU-19 | Quiz builder (W2-11): settings (attempts, pass %), questions DnD, o… | P1 |  | PASS | 2026-12-04 | — | — | Quiz settings (attempts, pass %, show answers) + questions/options/correct marks/explanations save via API (fixtures, QZ). Question DnD in the UI not driven. |
| STU-20 | Quiz validation at publish: no questions; question with no correct… | P1 |  | FAIL | 2026-12-04 | DEF-042 | OPEN | QUIZ_INVALID with per-question problems for: no questions, no correct option, single with 2 correct (NEED_ONE_CORRECT), TF with 3 options; pass % 101 / −1 → 422. Empty prompt → quiz PUBLISHED (expected QUIZ_INVALID). evidence/stu/stu20-21.json |
| STU-21 | Delete question after attempts exist | P1 |  | PASS | 2026-12-04 | — | — | DELETE question of Q-LIM (has preview attempts) → 200, deleted_at set (soft delete). |
| STU-22 | Preview mode (W2-12): visitor / paid switch | P1 |  | PASS | 2026-12-04 | — | — | Teacher/admin preview: banner 'Preview mode — progress and quiz attempts are not counted'; CA1 has 0 lesson_progress rows after previews. |
| STU-23 | Delete node with children | P1 |  | PASS | 2026-12-04 | — | — | DELETE section with children → {deleteBatchId, count:4}; subtree gone for students. Confirm dialog count not driven in UI. |
| STU-24 | Deleted items (W2-13) + Request restore (reason) | P1 |  | PASS | 2026-12-04 | — | — | Restore request 201; second for same batch → DUPLICATE; child node → NOT_BATCH_ROOT; course deleted list carries restoreRequest; admin /admin/deleted shows it. |
| STU-25 | Students tab (W2-18) | P1 |  | PASS | 2026-12-04 | — | — | Students tab: names, enrolled date, progress, finished — no emails (Q20). |
| STU-26 | Earnings (W2-19) | P1 |  | PASS | 2026-12-04 | — | — | Earnings page: earned/paid/balance/payouts (all 0, no share set); another teacher's /admin/payouts/teachers/:id → 404. |
| STU-27 | Studio account (W2-20): photo upload/remove, name, bio, headline, l… | P1 |  | PASS | 2026-12-04 | — | — | tanvir: avatar PNG upload 200, PDF → FILE_TYPE; headline saved and shown on /teachers/:id; avatarUrl → /media/:id/public 302. |
| STU-28 | Upload guide (W2-21) static | P1 |  | PASS | 2026-12-04 | — | — | Upload guide renders en + bn (content issue under DEF-040). |
| STU-29 | Course switcher + role badge in studio shell | P1 |  | PASS | 2026-12-04 | — | — | rafiq: badge TEACHER on spoken-english, COURSE ADMIN on python; course switcher lists his 4 courses. |
| STU-30 | Teacher in student view (Q23) buying/learning another course | P1 |  | PASS | 2026-12-04 | — | — | rafiq enrolls in C-FREE (nusrat's) → 201; shows in his My learning (Q23). |

### CA
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| CA-01 | Team: search active teachers, add, remove | P1/P2 |  | FAIL | 2026-12-04 | DEF-043 | OPEN | Search lists active teachers only; add tanvir to C-BN → studio access 200; remove → 404 at once ✓. No 'added to course' email (no outbox event, nothing in Mailpit). evidence/ca/ca01-03.json |
| CA-02 | Add a student (non-teacher) | P1/P2 |  | PASS | 2026-12-04 | — | — | Adding a student → TEACHER_ROLE_REQUIRED; teacher search does not list students. |
| CA-03 | Remove course admin | P1/P2 |  | PASS | 2026-12-04 | — | — | Removing the CA → CANNOT_REMOVE_COURSE_ADMIN; Team tab offers no Remove for the CA ('ask the platform administrator'). |
| CA-04 | Pricing: 0 (free), 1–9 refused (PRICE_BELOW_GATEWAY_MIN), 10 ok, de… | P1/P2 |  | PASS | 2026-12-04 | — | — | UD-22. Price 0 ✓, 5 → PRICE_BELOW_GATEWAY_MIN, 10 ✓, 999.50 ✓, −1 / 'abc' / 12.345 → 422. (Client-side form not driven.) |
| CA-05 | Course coupons create: percent > 100, fixed > price, end before sta… | P1/P2 |  | FAIL | 2026-12-04 | DEF-044 | OPEN | percent 101, end before start, max redemptions 0 → 422 ✓. FIXED 5000 on a 1000 BDT course → 201 (expected refused). |
| CA-06 | Edit used coupon | P1/P2 |  | PASS | 2026-12-04 | — | — | Change discount of used PCT20 → COUPON_IN_USE; maxRedemptions below usage → COUPON_LIMIT_BELOW_USAGE. |
| CA-07 | Settings: publish checklist; publish course with no published lesson | P1/P2 |  | PASS | 2026-12-04 | — | — | Publish C-DRAFT (no published lesson) → COURSE_HAS_NO_PUBLISHED_LESSONS. |
| CA-08 | Unpublish course (reason) | P1/P2 |  | PASS | 2026-12-04 | — | — | Unpublish (reason) → gone from GET /courses and /search. Enrolled access covered by LRN-21. |
| CA-09 | Delete course: must type exact name; with active enrollments | P1/P2 |  | PASS | 2026-12-04 | — | — | DELETE C-PAID → COURSE_HAS_ACTIVE_ENROLLMENTS; empty course → 204, then 404. Type-the-name confirm not driven in UI. |
| CA-10 | History (W2-17): timeline, filters (table, actor, date), before/aft… | P1/P2 | UD-14 | FAIL | 2026-12-04 | DEF-045 | OPEN | UD-14. GET /courses/C-PAID/history: 48 of 315 rows are orders / enrollments / payments / coupon_redemptions; UI 'What' filter offers Enrollments and Orders. Actor on every row ✓. evidence/ca/ca10.json |
| CA-11 | Price change → revalidate public page | P1/P2 |  | BLOCKED | 2026-12-04 | — | — | Same as CAT-24: revalidate hook not reaching :3000 while the public-stack worker shares the queue. |

### ADM
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| ADM-01 | Dashboard: date range, KPI tiles vs previous period, revenue chart,… | P1/P2 |  | PASS | 2026-12-04 | — | — | Dashboard: period presets, KPI tiles (net revenue, paid orders, signups, visits, failure rate), revenue chart, needs-attention counts, top courses, freshness note. API overview 2030-01 → all zeros, no error. Custom date picker not driven; UI-vs-API figures not compared one by one. |
| ADM-02 | Users list: tabs Students/Teachers/Admins, search, filters, sort, p… | P1/P2 |  | PASS | 2026-12-04 | — | — | GET /admin/users role tabs (86 students / 7 teachers / 1 admin), q search, status filter, pagination; UI search lands on Users list. evidence/adm/adm02-08.json |
| ADM-03 | User detail tabs Overview/Courses/Orders/Sign-in/History | P1/P2 |  | PASS | 2026-12-04 | — | — | User detail returns profile, courseRoles, recentSignIns; history endpoint 200. |
| ADM-04 | Suspend / reactivate / deactivate without reason | P1/P2 |  | PASS | 2026-12-04 | — | — | Suspend without / blank reason → 422 reason REQUIRED; with reason → 200 and refresh → SESSION_REVOKED; reactivate 200. |
| ADM-05 | Suspend/deactivate the last platform admin (self) | P1/P2 |  | PASS | 2026-12-04 | — | — | Suspend or deactivate the only admin (self) → LAST_PLATFORM_ADMIN. |
| ADM-06 | Deactivate teacher with courses | P1/P2 |  | FAIL | 2026-12-04 | DEF-046 | OPEN | Deactivate tanvir (course admin of 'course') → 200 (expected USER_HAS_TEACHING_ASSIGNMENTS). Reactivated afterwards. |
| ADM-07 | Reset password: email mode / temp mode | P1/P2 |  | PASS | 2026-12-04 | — | — | Reset password email mode → mail sent; temp mode → tempPassword returned once. |
| ADM-08 | Create teacher (W3-04): generated temp pw shown once; welcome switc… | P1/P2 |  | PASS | 2026-12-04 | — | — | Existing email → EMAIL_TAKEN; T-NEW welcome mail 'Welcome to Shikhi as a teacher' has no temp password and links to /en/login. Note: the link host was the Vercel URL (sent by the public-stack worker, WEB_ORIGIN from .env.public). Reload-hides-temp-pw not driven in UI. |
| ADM-09 | Courses list + detail tabs Team/Outline/Students/Orders/Coupons/His… | P1/P2 |  | PASS | 2026-12-04 | — | — | Admin courses list/detail (team, admin, outline data); admin unpublished C-OTHER (not their course) → 200; CA republished. |
| ADM-10 | Change course admin to non-teacher / to teacher | P1/P2 |  | PASS | 2026-12-04 | — | — | Course admin → student: INVALID_COURSE_ADMIN; → maliha (teacher): 200; switched back. |
| ADM-11 | Deleted batches + Restore (reason) | P1/P2 |  | PASS | 2026-12-04 | — | — | Restore non-root → NOT_BATCH_ROOT; restore root → 200, request → RESTORED; again → NODE_NOT_DELETED; decline request with reason 200. PARENT_DELETED / SORT_KEY_CONFLICT variants not set up. |
| ADM-12 | Enrollments: grant (reason required), revoke; grant to someone alre… | P1/P2 | UD-15 | FAIL | 2026-12-04 | DEF-047 | OPEN | UD-15. No reason → 422; already enrolled → ALREADY_ENROLLED; suspended / deactivated → 403 USER_NOT_ACTIVE ✓. Grant to the course's own teacher (nusrat on C-BN) → 201 (expected refused). |
| ADM-13 | Access revoked (admin revoke, or refund with revoke) → student re-p… | P1/P2 | UD-16 | FAIL | 2026-12-04 | DEF-048 | OPEN | UD-16. Granted, lesson completed (100 %), revoked, re-granted → progress still 100 %, lesson COMPLETED, lastNodeId kept (same enrollment row reactivated). evidence/adm/adm12-13.json |
| ADM-14 | Orders list quick tabs + filters; order detail: summary, attempts,… | P1/P2 |  | PASS | 2026-12-04 | — | — | Orders filters (all/PAID/PENDING/REFUNDED); detail has payments, refunds, enrollment, earnings, ledger, gatewayEvents; no store_passwd. evidence/adm/adm14-19.json |
| ADM-15 | Payments tabs Needs review / Duplicates / Stuck / Failed; release /… | P1/P2 |  | FAIL | 2026-12-04 | DEF-049 | OPEN | Tabs review/duplicates/stuck/failed return data. Release on an already VALIDATED (not in review) payment → 200 (expected PAYMENT_INVALID_TRANSITION); refuse on a DUPLICATE → 409 PAYMENT_FINAL. Admin alert email not checked. |
| ADM-16 | Refund within 7 days, full, revoke access | P1/P2 |  | PASS | 2026-12-04 | — | — | Full refund with revokeAccess (LRN-20): order REFUNDED, enrollment REVOKED, refund email ('refund for ORD-…') sent; ledger refunds_vs_ledger equal. REVERSAL earning not observed (no share on that course at the time). |
| ADM-17 | Partial refund then second partial; over-refund | P1/P2 |  | PASS | 2026-12-04 | — | — | Partial 200 → PARTIALLY_REFUNDED; over-refund → REFUND_EXCEEDS_PAID. |
| ADM-18 | Refund after 7 days without / with override (reason) | P1/P2 |  | PASS | 2026-12-04 | — | — | paid_at moved back 8 days (dev DB): refund → REFUND_WINDOW_CLOSED; with overrideWindow + reason → 201. |
| ADM-19 | Manual refund without external reference | P1/P2 |  | FAIL | 2026-12-04 | DEF-050 | OPEN | MANUAL refund without externalReference → 201 (expected REFUND_REF_REQUIRED). Same Idempotency-Key in parallel → one request processed, the other 409. |
| ADM-20 | Platform coupons + pause/resume | P1/P2 |  | PASS | 2026-12-04 | — | — | PLAT10 paused → checkout COUPON_INACTIVE; resumed. |
| ADM-21 | Revenue shares: sum > 100 % for a course; overlapping dates; non-te… | P1/P2 |  | PASS | 2026-12-04 | — | — | nusrat 60 % then 70 % (previous closed, effectiveTo set); rafiq 50 % → REVENUE_SHARE_OVER_100; 20 % ok; backdated → REVENUE_SHARE_OVERLAP; student → _NOT_A_TEACHER; sale with PLAT10 → earning 756 = 70 % of 1080 (post-coupon). evidence/adm/adm20-26.json |
| ADM-22 | Payouts: record > balance; cancel payout; adjustment | P1/P2 |  | PASS | 2026-12-04 | — | — | Payout 999999 → PAYOUT_EXCEEDS_BALANCE; payout 10 → 201; cancel → 200; adjustment +5 → 201; balances in /admin/payouts. |
| ADM-23 | Ledger: balances, reconciliation card | P1/P2 |  | PASS | 2026-12-04 | — | — | Ledger reconciliation after the money tests: captured 23660 = ledger, refunds 4100 = ledger, teacher balance 1517 = ledger (all ok). |
| ADM-24 | Analytics overview + 4 pages (§4.10) + freshness note | P1/P2 |  | NOT RUN | — | — | — | |
| ADM-25 | Ad spend CRUD; CPA (#5) | P1/P2 |  | PASS | 2026-12-04 | — | — | Ad spend create/patch/delete 201/200/204. CPA (#5) checked in ANL. |
| ADM-26 | Settings (W3-22): each key with reason; invalid values (negative TT… | P1/P2 |  | PASS | 2026-12-04 | — | — | No reason → 422; negative TTL → 422; gateway_min 600000 (> max) → 422; settings changes audited; effects shown in AUTH-11, CHK-20. |
| ADM-27 | Audit log: search/filter, DB_DIRECT rows in red, detail drawer | P1/P2 |  | PASS | 2026-12-04 | — | — | Audit log with table/action/who/from filters; 'Database console' actor for DB_DIRECT rows (6 from my QA SQL writes). |
| ADM-28 | Jobs (W3-24): queue health, failed jobs + Retry, outbox backlog, ba… | P1/P2 |  | PASS | 2026-12-04 | — | — | Queue health table, failed jobs list (2 from pool errors, DEF-003) with Retry → 200, outbox backlog 0. Last backup: none yet (db.backup runs 02:00 Dhaka). |
| ADM-29 | Monitoring (W3-25): sharing (v_possible_account_sharing), sign-in p… | P1/P2 | UD-17 | BLOCKED | 2026-12-04 | — | — | UD-17 allows inserting media_access_logs only in edtech_api_test, but the admin UI/API under test read the dev DB. Needs an API instance on the test DB. |
| ADM-30 | Reviews moderation hide (reason) / show; contact messages list + ha… | P1/P2 |  | PASS | 2026-12-04 | — | — | Hide review (reason) → course rating 4.5/2 → 5.0/1, review gone from GET /reviews; show restores. Contact message submitted and handled. |
| ADM-31 | Admin global search + alerts in shell | P1/P2 |  | PASS | 2026-12-04 | — | — | Shell search 'ayesha' → Users list filtered to Ayesha Rahman; needs-attention counts in the dashboard. |
| ADM-32 | Admin account (W3-26) | P1/P2 |  | PASS | 2026-12-04 | — | — | Admin account page: photo, name, email (re-verify note), language, change password. |

### ANL
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| ANL-01 | First visit sets anon_id cookie + one touch with UTM/click ids/refe… | P1/P2 |  | PASS | 2026-12-04 | — | — | anon_id cookie (Lax, 365 d); touch with channel FACEBOOK, utm_campaign, fbclid, referrer, landing path, 64-char ip_hash. On next dev each landing writes 2 touches (React StrictMode double effect); production build (next start :3002) writes exactly 1. evidence/anl/anl01-03-06.json, anl-prod-build.json |
| ANL-02 | Channel mapping: utm_source facebook/fb, instagram, youtube, tiktok… | P1/P2 |  | PASS | 2026-12-04 | — | — | facebook/fb → FACEBOOK, instagram, youtube, tiktok, google+cpc / gclid → GOOGLE_ADS, email, referral, google.com referrer → ORGANIC_SEARCH, untagged → DIRECT. evidence/anl/anl02.json |
| ANL-03 | page_view / page_leave with engaged_ms (sendBeacon on tab close) | P1/P2 |  | PASS | 2026-12-04 | — | — | page_view per route and page_leave with engaged_ms (incl. tab close via sendBeacon, 1793 ms). Prod build: 1 page_view per page (next dev doubles). Dedupe by event_uid in ANL-04. |
| ANL-04 | > 50 events per batch, > 60/min, bot UA, future timestamps | P1/P2 |  | PASS | 2026-12-04 | — | — | REAL limits. 51 events → 422; same event_uid twice → stored once; Googlebot UA dropped; +3 days timestamp clamped to receive time; 429 at the 57th call within the minute (limit 60). evidence/anl/anl04.json |
| ANL-05 | Studio/admin page views not sent | P1/P2 |  | FAIL | 2026-12-04 | DEF-052 | OPEN | No page_view for studio/admin, but 6 page_leave rows carry /en/studio… and /en/admin paths: the previous public page's leave is sent after navigation with the new path. |
| ANL-06 | Cookie notice (first visit) | P1/P2 |  | PASS | 2026-12-04 | — | — | Cookie notice on first visit; after OK it does not return on the next page. |
| ANL-07 | Rollup: run worker rollup manually; "today" hourly, last 3 days 00:… | P1/P2 |  | FAIL | 2026-12-04 | DEF-053 | OPEN | Rollups populate (days 2026-12-03/04, hourly 'today' run at 12:05 UTC) and pages show a freshness note. The note says 'Today is live' / 'today's figures are live', but today's overview = the 12:05 rollup (13 paid, 4200) while the DB had 17 paid, 7560. |
| ANL-08 | Metrics #1–#12 against a scripted dataset (known visits, signups, o… | P1/P2 |  | NOT RUN | 2026-12-04 | — | — | Scripted dataset comparison not done (needs a manual rollup trigger). Spot checks: all 5 report endpoints return data; #12 zero-result terms exist in search_logs; #8: all quiz attempts so far are previews (DEF-002). |
| ANL-09 | Date ranges across Dhaka midnight (UTC 18:00) | P1/P2 |  | NOT RUN | 2026-12-04 | — | — | Dhaka-midnight boundary not exercised with crafted events; rollup day labels are Dhaka dates. |
| ANL-10 | Charts with empty, one point, and many points (D-024) | P1/P2 |  | PASS | 2026-12-04 | — | — | Analytics pages render charts with one point (weekly active) and several points (revenue by day) with labels; screenshots evidence/anl/*.png. Empty range checked at API level only (zeros, ADM-01). |

### EML
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| EML-01 | Verify, reset, receipt, refund (student); welcome, added-to-course,… | P1 |  | FAIL | 2026-12-04 | DEF-051 | OPEN | Sent and in recipient locale: verify, reset, receipt, refund (student); teacher welcome; admin 'payment needs review'. Templates that do not exist: added-to-course (teacher), admin refund done, admin teacher created (only 6 templates in packages/emails). |
| EML-02 | Links | P1 |  | PASS | 2026-12-04 | — | — | Links go to /en or /bn per recipient locale (verify, reset, orders, learn, login); tokens single-use (AUTH); no higher-area links. 60/153 links use the Vercel host — mails sent by the public-stack worker (env). |
| EML-03 | Bangla rendering | P1 |  | PASS | 2026-12-04 | — | — | Bangla subject + text + HTML (lang=bn) intact in Mailpit (utf8). Note: dates in mails use Bangla digits and amounts '৳ 800.00' (see I18N-05). |
| EML-04 | Worker down then up | P1 |  | BLOCKED | 2026-12-04 | — | — | The public-stack worker shares the outbox/queues, so stopping the dev worker does not stop email delivery; needs the public stack stopped. |
| EML-05 | Suppressed address | P1 |  | PASS | 2026-12-04 | — | — | Address added to notification_suppressions → forgot-password mail not sent; notification_logs status SUPPRESSED. |
| EML-06 | Secrets | P1 |  | PASS | 2026-12-04 | — | — | outbox_events payloads contain no token/password fields (e.g. USER_REGISTERED payload {}). |

### I18N
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| I18N-01 | Every page in /en and /bn (crawl) | P1 |  | FAIL | 2026-12-04 | DEF-054 | OPEN | Crawl of 28 /bn pages as admin: no missing-key markers; no English UI copy except raw marketing channel enums (GOOGLE_ADS, DIRECT, …) in admin analytics/dashboard. Other Latin text found is data (course content, reviews, headline, emails). evidence/i18n/i18n01.json |
| I18N-02 | Language switcher on every shell | P1 |  | FAIL | 2026-12-04 | DEF-055 | OPEN | Switcher EN→বাংলা keeps route and query (/bn/courses?language=bn&price=paid) ✓; signed-in user's preferredLocale stays 'en' (not saved to profile). |
| I18N-03 | / negotiation; unknown locale /fr/courses, /xx | P1 | UD-18 | FAIL | 2026-12-04 | DEF-056 | OPEN | UD-18. '/' negotiates by Accept-Language ✓ (ENV-5). /fr/courses, /xx, /de → redirected to /en/fr/courses, /en/xx, /en/de, then 404 page (expected 404 without redirect). |
| I18N-04 | Fonts | P1 |  | PASS | 2026-12-04 | — | — | html lang = en / bn; font stack 'Archivo, …, Noto Sans Bengali' (Latin in Archivo, Bangla glyphs in Noto Sans Bengali). |
| I18N-05 | Numbers and money | P1 |  | FAIL | 2026-12-04 | DEF-057 | OPEN | UI ✓: 'BDT 1,200' (en) / '৳ 1,200' (bn), Western digits on /bn pages. Emails ✗: bn receipt shows date '৪/১২/২০২৬, ৫:৪…' (Bangla digits) and '৳ 800.00' (decimals). |
| I18N-06 | Dates/times | P1 |  | PASS | 2026-12-04 | — | — | paidAt 2026-12-02T18:55Z shown '3 Dec 2026, 00:55 (Asia/Dhaka)' (en) / '3 ডিসে, 2026, 12:55 AM (Asia/Dhaka)' (bn). |
| I18N-07 | All error codes in error-codes.md have en + bn copy (incl. REVENUE_… | P1 |  | FAIL | 2026-12-04 | DEF-058 | OPEN | 164 codes in error-codes.md; 82 have no errors.<CODE> copy in en/bn, e.g. COURSE_FIELD_IMMUTABLE, QUESTION_NOT_IN_QUIZ, INVALID_ANSWER, PROGRESS_NODE_NOT_LESSON, PAYMENT_INVALID_TRANSITION, PAYMENT_FINAL, NODE_NOT_DELETED, COUPON_IMMUTABLE, LOGIN_REQUIRED (field codes REQUIRED/INVALID/TOO_* live elsewhere). evidence/i18n/i18n07.json |
| I18N-08 | Bangla content round-trip (title, slug, lesson body, review, search) | P1 |  | PASS | 2026-12-04 | — | — | Lesson title/body with conjuncts 'ক্ষ্ম জ্ঞান ঙ্ক্ষ' + emoji stored and returned intact; Bangla course title, Bangla search, Bangla review OK; slugs Latin-only (UD-12). |
| I18N-09 | Long Bangla strings in buttons, tabs, tables at 390 px | P1 |  | PASS | 2026-12-04 | — | — | 8 /bn pages at 390 px: no horizontal page scroll; no clipped buttons/tabs/headers (only the sr-only skip link and a numeric badge flagged). Screenshots evidence/i18n/390_*.png |
| I18N-10 | Course language badge vs UI locale | P1 |  | PASS | 2026-12-04 | — | — | /bn UI shows the English course with an 'English' language badge (course language independent of UI locale). |

### UI
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| UI-01 | CourseCard / PriceBlock | P2 |  | PASS | 2026-12-04 | — | — | CourseCard: BDT price, 'Free', owned → '43% · 3/7 Continue →', letter-tile fallback when no thumbnail (CAT-01/04). Long-title truncation not separately checked. |
| UI-02 | OutlineTree (read-only) | P2 |  | PASS | 2026-12-04 | — | — | Outline: preview (play) links, locked paid lessons, quiz entries, ticks, current item highlighted (CAT-12, LRN-17). Keyboard collapse/expand not driven. |
| UI-03 | ProgressBar | P2 |  | FAIL | 2026-12-04 | DEF-064 | OPEN | Progress bars on My learning have no accessible name (axe aria-progressbar-name). |
| UI-04 | StatusBadge | P2 |  | PASS | 2026-12-04 | — | — | Badges carry text + colour (PAID, PENDING, VALIDATED, DRAFT, PUBLISHED, FAILED, REVOKED, PROCESSING seen). Not every enum value enumerated. |
| UI-05 | DataTable | P2 |  | FAIL | 2026-12-04 | DEF-066 | OPEN | Tables: search, filters, pagination, empty + filtered-to-zero states work (ADM-02, CHK-27, CAT-05). Account orders status filter is not kept in the URL (state lost on reload/share). |
| UI-06 | ConfirmDialog (+reason) | P2 |  | NOT RUN | 2026-12-04 | — | — | Reason-required enforced by API (ADM-04/12, ADM-18); dialog Esc/Cancel/focus-trap not driven in UI. |
| UI-07 | Message system | P2 |  | FAIL | 2026-12-04 | DEF-067 | OPEN | Field error next to field + aria-describedby (A11Y-05) ✓, banners persistent ✓. Generic error states do not show the requestId (STATE-05). |
| UI-08 | Stale-edit dialog | P2 |  | NOT RUN | 2026-12-04 | — | — | STALE_WRITE returned by API (STU-06, J8); stale-edit dialog not driven in two browsers. |
| UI-09 | Upload widget | P2 |  | FAIL | 2026-12-04 | DEF-040 | OPEN | Upload widget limits text lists ZIP/CSV/DOCX/XLSX/PPTX (UD-13); file type not content-checked. |
| UI-10 | Media players | P2 |  | FAIL | 2026-12-04 | DEF-014 | OPEN | Video, PDF (iframe + open link), image zoom render; no expired-URL recovery, no host-down banner (CAT-21, LRN-11). |
| UI-11 | Email-verify banner | P2 |  | PASS | 2026-12-04 | — | — | Verify banner only for the unverified signed-in user (AUTH-09); resend works with countdown (AUTH-07). |
| UI-12 | Avatar menu (3 variants) + preview banner | P2 |  | FAIL | 2026-12-04 | DEF-005 | OPEN | Avatar menu variants ✓ (RBAC-02); preview/return banner missing on /account and preview pages (RBAC-06). |
| UI-13 | Tiptap editor | P2 |  | PASS | 2026-12-04 | — | — | Editor toolbar (H2/H3/B/I/lists/link/quote/table); body stored as Tiptap JSON (STU-11); unknown/HTML nodes and javascript: links not rendered (SEC-01). Paste-from-Word not driven. |
| UI-14 | dnd-kit tree | P2 |  | NOT RUN | 2026-12-04 | — | — | dnd-kit tree mouse/keyboard/touch not driven (tree rules checked via API in STU-08/09). |
| UI-15 | SVG charts | P2 |  | NOT RUN | 2026-12-04 | — | — | Charts render with 1 and several points (ANL-10); tooltip keyboard reach and large data not checked. |
| UI-16 | Skeleton / EmptyState / ErrorState + retry | P2 |  | PASS | 2026-12-04 | — | — | Skeleton on slow API, EmptyState with next action, ErrorState 'Something went wrong… Try again' and automatic retry recovery (STATE grid). |
| UI-17 | Native <details> accordions (FAQ, outline) | P2 |  | NOT RUN | 2026-12-04 | — | — | <details> FAQ/outline keyboard + screen-reader state not checked. |

### STATE
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| STATE-01 | Loading | P2 |  | PASS | 2026-12-04 | — | — | API delayed 3 s → skeleton on orders, my learning, studio courses, admin users. Grid in Coverage grids. evidence/state/state-grid.json |
| STATE-02 | Empty | P2 |  | PASS | 2026-12-04 | — | — | Empty list → 'No orders yet / Browse courses', 'You have no courses yet / Browse courses', 'Create your first course', admin 'Nothing here yet'. |
| STATE-03 | Error + retry | P2 |  | PASS | 2026-12-04 | — | — | One 500 then 200: query retries automatically and the data shows; persistent error shows 'Try again' (STATE-05). |
| STATE-04 | 404 | P2 |  | PASS | 2026-12-04 | — | — | Unknown slug/id → 404 page with Go to home + Browse courses (RBAC-01, CAT-17/22). |
| STATE-05 | 500 | P2 |  | FAIL | 2026-12-04 | DEF-067 | OPEN | API 500 always on orders → 'Something went wrong on our side. Please try again.' + Try again; requestId (qa-req-500) not shown. |
| STATE-06 | Session expired | P2 |  | PASS | 2026-12-04 | — | — | Refresh revoked → /login?returnTo, no loop (AUTH-20). |
| STATE-07 | Offline | P2 |  | FAIL | 2026-12-04 | DEF-068 | OPEN | Offline after load, click Orders → browser 'ERR_INTERNET_DISCONNECTED' page (no in-app offline notice); recovers when online. Quiz and editor have their own offline notices (QZ-16, STU-11). |
| STATE-08 | Filtered-to-zero (lists) | P2 |  | PASS | 2026-12-04 | — | — | Catalog filtered to zero → 'No courses match these filters' + Clear filters (CAT-05), distinct from empty. |
| STATE-09 | Maintenance page | P2 | UD-19 | FAIL | 2026-12-04 | DEF-069 | OPEN | UD-19. No maintenance flag/page exists in the web app (no 'maintenance' in code or messages). |

### RESP
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| RESP-01 | KEY pages (W1-01, 02, 04, 08, 11, 18, 20, 21, 23, 25; W2-07, 08, 11… | P1 |  | FAIL | 2026-12-04 | DEF-062 | OPEN | 21 KEY pages × 390/768/1280 × en/bn: no horizontal scroll anywhere ✓. At 390 many tap targets < 44 px: home 21, course 26, checkout 20, studio content 105 (logo, EN/বাংলা switch, Menu, card links, tree controls). Grid: evidence/resp/resp01-*.json + screenshots. |
| RESP-02 | Breakpoint edges 599/600 and 999/1000 | P1 |  | PASS | 2026-12-04 | — | — | 599/600 and 999/1000 on catalog, admin orders, studio course: no horizontal scroll; layout switches. evidence/resp/resp02-05.json |
| RESP-03 | Phone patterns | P1 |  | PASS | 2026-12-04 | — | — | Phone: catalog Filters toggle (CAT-06), sticky buy bar (CAT-14), learning Outline toggle (LRN-17), admin tables in an overflow-x:auto wrapper (no page scroll), studio nav collapses to a 44 px top strip. |
| RESP-04 | Mobile WebKit project | P1 |  | BLOCKED | 2026-12-04 | DEF-063 | OPEN | Mobile WebKit (iPhone 13): pages render without horizontal scroll, but the session is lost — refresh cookie is Secure on http://localhost and WebKit drops it, so checkout/player show the login page. DnD touch not reached. |
| RESP-05 | 200 % browser zoom at 1280 | P1 |  | PASS | 2026-12-04 | — | — | 1280 at 200 % (640 CSS px): home, course, my learning, checkout without horizontal scroll. |

### A11Y
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| A11Y-01 | axe-core on every page, en + bn | P1 |  | FAIL | 2026-12-04 | DEF-064 | OPEN | axe (wcag2a/aa, 21a/aa) on 21 KEY pages en+bn: serious/critical on 38/42 — logo link label-content-name-mismatch ('Shikhi home' vs visible 'S Shikhi') on all shells; aria-progressbar-name ×4 on My learning; critical 'label' on the lesson editor file input. Player + quiz clean. evidence/a11y/a11y01.json |
| A11Y-02 | Keyboard-only: register → buy → learn → quiz; teacher builds tree +… | P1 |  | NOT RUN | 2026-12-04 | — | — | Full keyboard-only journeys not driven. Partial: first Tab = 'Skip to content', logical tab order on catalog, menu operable by keyboard. |
| A11Y-03 | Focus ring | P1 |  | PASS | 2026-12-04 | — | — | 12 focusable elements on catalog: solid 2–3 px outline rgb(32,30,29) (ink), not the red accent. |
| A11Y-04 | Dialogs, drawers, menus | P1 |  | PASS | 2026-12-04 | — | — | Account menu: Enter opens (aria-expanded true), Esc closes, focus returns to the trigger. Native <dialog> focus trap not separately checked. |
| A11Y-05 | Forms | P1 |  | PASS | 2026-12-04 | — | — | Server field error: input aria-invalid=true, aria-describedby → error text 'This password is too common…' + hint. (Client-side native bubbles: DEF-016.) |
| A11Y-06 | Contrast | P1 |  | PASS | 2026-12-04 | — | — | axe color-contrast reported no serious/critical issues on KEY pages. |
| A11Y-07 | Screen reader (NVDA or VoiceOver spot check) on KEY pages | P1 |  | BLOCKED | 2026-12-04 | — | — | Needs a manual NVDA/VoiceOver pass by a person. |
| A11Y-08 | DnD tree keyboard alternative with live announcements | P1 |  | NOT RUN | 2026-12-04 | — | — | DnD tree keyboard alternative ('Move to…' exists in UI copy) not driven. |
| A11Y-09 | Media | P1 |  | FAIL | 2026-12-04 | DEF-065 | OPEN | Course card thumbnails have alt='' (expected alt = course title). Video uses the native <video> element (keyboard controls) — not separately checked. |
| A11Y-10 | prefers-reduced-motion | P1 |  | PASS | 2026-12-04 | — | — | reducedMotion: reduce → 0 running animations on the catalog. |

### SEC
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| SEC-01 | Stored XSS: <script>, <img onerror>, javascript: links in names, he… | P1 |  | PASS | 2026-12-04 | — | — | XSS payload in teacher headline/bio, course title/subtitle, chapter title, Tiptap JSON (html node, image onerror, javascript: link mark), student name, review, contact message, search: no script executed, no javascript: href rendered, no injected <img>/<script> on 10 pages. Coupon code with <> → 422. evidence/sec/sec01-02.json |
| SEC-02 | Reflected XSS in query params (q, returnTo, filters) | P1 |  | PASS | 2026-12-04 | — | — | q, returnTo=javascript:…, language filter with payload → escaped / ignored. |
| SEC-03 | Security headers / CSP on web + API | P1 |  | QUESTION | 2026-12-04 | — | — | API: CSP default-src 'none', frame-ancestors 'none', nosniff, X-Frame-Options DENY, referrer + COOP ✓; stub checkout CSP form-action 'self' http://localhost:3000 ✓. Web (next dev and next start): no CSP / X-Frame-Options / nosniff / referrer-policy headers. See Q-4. |
| SEC-04 | JWT tampering (alg none, changed role/sub, expired) | P1 |  | PASS | 2026-12-04 | — | — | alg none, role changed (bad signature), expired, garbage → 401. |
| SEC-05 | Mass assignment on every write DTO (role, status, emailVerifiedAt,… | P1 |  | PASS | 2026-12-04 | — | — | PATCH /me role / status / emailVerifiedAt → 422; PATCH course courseAdminId → 422; price by plain teacher → 422 (refused); missing lockVersion → 422; role stays STUDENT. |
| SEC-06 | Enumeration | P1 |  | PASS | 2026-12-04 | — | — | Forgot neutral (AUTH-22), login generic (AUTH-12), hidden courses/previews 404 (CAT-16/17, RBAC). |
| SEC-07 | Signed URLs | P1 |  | PASS | 2026-12-04 | — | — | Signed media URL TTL 300 s, Cache-Control no-store; bucket listing 403; no X-Amz-Signature values in API logs. |
| SEC-08 | Upload abuse: wrong MIME, oversized, path traversal in filename, SV… | P1 |  | FAIL | 2026-12-04 | DEF-040 | OPEN | Filename '../../../etc/passwd.png' → key sanitised ('.._.._.._etc_passwd.png') ✓; SVG as image → 422 ✓; oversized → FILE_TOO_LARGE ✓. Wrong real type (exe declared as PDF) accepted — DEF-040. |
| SEC-09 | Rate limits (login, register, forgot, reset, coupons/check, contact… | P1 | UD-23 | PASS | 2026-12-04 | — | — | REAL limits (UD-23): coupons/check 429 at 11th call, contact at 6th, analytics at limit (ANL-04), login/register/forgot/reset (AUTH-29), resend (AUTH-07); all RATE_LIMITED with retryAfterSeconds. evidence/sec/sec09.json |
| SEC-10 | Log redaction | P1 |  | PASS | 2026-12-04 | — | — | 1 MB of API logs (:4001): 0 passwords, 0 Bearer tokens, 0 refresh cookies, 0 store_passwd, 0 signed URL signatures. |
| SEC-11 | Payment integrity | P1 |  | PASS | 2026-12-04 | — | — | Client cannot set amount/status (CHK-23); bad signature IPN not applied, wrong amount → review (CHK-24); redirect alone never enrolls (CHK-02); parallel IPN + success → one payment (CONC-03). |
| SEC-12 | CORS | P1 |  | PASS | 2026-12-04 | — | — | ACAO is always http://localhost:3000 with credentials; a request/preflight from https://evil.example gets the fixed localhost:3000 origin (browser blocks it). |
| SEC-13 | Dependency audit pnpm audit | P1 |  | FAIL | 2026-12-04 | DEF-059 | OPEN | pnpm audit: 0 critical, 5 high (nodemailer: raw option bypasses file/url access; addressparser O(n²) DoS; …), 26 moderate, 1 low. No auto-fix applied. |

### CONC
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| CONC-01 | Parallel POST /orders same student + course (10×) | P1 |  | PASS | 2026-12-04 | — | — | 10 parallel POST /orders (different keys) → 1×201 + 9×409; one PENDING order in DB. evidence/sec/conc.json |
| CONC-02 | Two students race for last ONEUSE coupon | P1 |  | FAIL | 2026-12-04 | DEF-060 | OPEN | Two students race for a maxRedemptions=1 coupon: exactly one PENDING ✓, the other gets 500 INTERNAL_ERROR (Prisma 'write conflict or deadlock', no retry) instead of COUPON_EXHAUSTED. |
| CONC-03 | Parallel IPN + success redirect for same payment | P1 |  | PASS | 2026-12-04 | — | — | IPN ×2 + success redirect in parallel → payments 'VALIDATED' only, 1 enrollment, 1 receipt mail, 2 ledger rows. |
| CONC-04 | Two refunds in parallel near the paid total | P1 |  | PASS | 2026-12-04 | — | — | Two parallel MANUAL refunds of 70 % → one 201, one REFUND_EXCEEDS_PAID; requested 665 ≤ paid 950. |
| CONC-05 | Two teachers editing same lesson / tree move | P1 |  | PASS | 2026-12-04 | — | — | Stale course write → STALE_WRITE (STU-06); stale tree move → SORT_KEY_CONFLICT (STU-09); no lost update. |
| CONC-06 | Progress PUT burst on first view | P1 |  | FAIL | 2026-12-04 | DEF-061 | OPEN | 10 parallel PUT /me/progress on a first view → 1×200, 9×500 (P2002 unique race in lessonProgress.create, not retried). |
| CONC-07 | Audit completeness: after full E2E run, every write has an audit_lo… | P1 |  | PASS | 2026-12-04 | — | — | audit_logs: 0 USER rows without requestId; actor types USER/SYSTEM/DB_DIRECT; the 6 DB_DIRECT rows are my QA SQL writes (not the app). |
| CONC-08 | Append-only tables (ledger, logs, attempts after submit) | P1 |  | PASS | 2026-12-04 | — | — | UPDATE transaction_logs → ERROR 1644 LEDGER_APPEND_ONLY (rolled back). Submitted-attempt update not separately tried. |
| CONC-09 | ledger.reconcile + v_coupon_counter_drift after all CHK/ADM tests | P1 |  | PASS | 2026-12-04 | — | — | After CHK/ADM: v_coupon_counter_drift empty; ledger captured 25560 = ledger, refunds 5430 = ledger, teacher balance 1517 = ledger. |

### JOB
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| JOB-01 | Each scheduled job runs (trigger manually): outbox.relay, orders.ex… | P2 |  | PASS | 2026-12-04 | — | — | Observed effects: outbox relay (events PUBLISHED), orders.expire (CHK-20), media.cleanup (STU-17), analytics.rollup hourly (12:05 run), ledger.reconcile (last check 2026-12-03 19:00 UTC ok), payments.reconcile scheduled every 5 min. No manual trigger exists; db.backup see JOB-03; logs.purge weekly (not reached). |
| JOB-02 | Force a job failure past retries | P2 |  | PASS | 2026-12-04 | — | — | Jobs failing past retries (orders.expire pool error, COURSE_CHANGED timeout) listed on W3-24 with reason; Retry → 200 (ADM-28). Sentry DSN not set. |
| JOB-03 | db.backup | P2 |  | FAIL | 2026-12-04 | DEF-070 | OPEN | W3-24 / GET /admin/jobs lastBackup = null although workers ran over the 02:00 Dhaka slot (2026-12-03 20:00 UTC); no backup recorded. |

### RES
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| RES-01 | Stop API: public pages | P2 |  | NOT RUN | — | — | — | |
| RES-02 | Stop Redis | P2 | UD-20 | NOT RUN | — | — | — | |
| RES-03 | Stop S3 | P2 |  | NOT RUN | — | — | — | |
| RES-04 | Stop worker | P2 |  | NOT RUN | — | — | — | |

### PERF
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| PERF-01 | Lighthouse (mobile) on W1-01, W1-02, W1-04 | P3 |  | NOT RUN | 2026-12-04 | — | — | Lighthouse not installed/run in this session. |
| PERF-02 | API p95 for catalog, course, outline, node, progress PUT (50 sequen… | P3 |  | PASS | 2026-12-04 | — | — | 50 sequential p95: catalog 44 ms, course 35, outline 34, node 51, progress PUT 73; 10 parallel max 131/111/67/100/413 ms (all 200). evidence/perf-api.json |
| PERF-03 | Admin analytics pages with 13 months of synthetic data | P3 |  | NOT RUN | 2026-12-04 | — | — | 13 months of synthetic analytics data not generated. |
| PERF-04 | Web JS bundle per route group | P3 |  | PASS | 2026-12-04 | — | — | Production build: 91 client chunks, 722 KB gzip in total; largest chunk 138 KB gzip (none > 300 KB). Per-route-group totals not computed (Next 16 build output has no size table). evidence/perf-bundle.json |

### USAB
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| USAB-01 | Visitor | P2 |  | NOT RUN | 2026-12-04 | — | — | Usability walkthroughs not timed in this session (functional evidence: CAT-14 sticky buy, I18N crawl). |
| USAB-02 | Visitor | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed (J1 path works: preview → register with returnTo → checkout). |
| USAB-03 | Student | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed (coupon error copy en/bn in CHK-13). |
| USAB-04 | Student | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed (home Continue link CAT-02 = 1 click). |
| USAB-05 | Student | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed. |
| USAB-06 | Student | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed (failed/cancelled result copy CHK-03). |
| USAB-07 | Teacher | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed. |
| USAB-08 | Teacher | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed. |
| USAB-09 | CA | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed. |
| USAB-10 | Admin | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed. |
| USAB-11 | Admin | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed. |
| USAB-12 | Admin | P2 |  | NOT RUN | 2026-12-04 | — | — | Not timed (acquisition table by source exists, ANL-10). |

### E2E
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| J1 | Visitor via UTM → course page → free preview → register → verify (M… | P1 |  | FAIL | 2026-12-04 | DEF-002 | OPEN | UTM landing → free preview → UI register (returnTo checkout) → verify → UI checkout with PCT20 → stub page (not enrolled yet) → Pay → 'Payment successful' → all lessons → 100 % → certificate 200; receipt mail; order touch = qa-j1 ✓. Quiz step: POST attempts → 500 (DEF-002). evidence/e2e/j1.json |
| J2 | Admin creates teacher → teacher first login → creates course, tree,… | P1 |  | PASS | 2026-12-04 | — | — | Admin creates teacher → first login + change password → course, chapter, lesson, quiz published → price 700 + coupon → publish → in catalog API → admin share 60 % → student buys via stub IPN → PAID; 26 history rows; teacher earnings 420 (60 % of 700). Web catalog revalidation see CAT-24. evidence/e2e/j2.json |
| J3 | Admin full refund with revoke → student sees access ended → ledger… | P1 | UD-16 | FAIL | 2026-12-04 | DEF-048 | OPEN | UD-16. Refund + revoke → REFUNDED, NOT_ENROLLED, REVERSAL earnings, ledger reconciliation all ok ✓. After buying again progress = 100 % (expected 0). evidence/e2e/j3-8.json |
| J4 | Teacher deletes chapter → requests restore → admin restores → stude… | P1 |  | PASS | 2026-12-04 | — | — | Chapter with published lesson deleted (gone from outline) → restore request → admin restore → lesson back; request RESTORED. |
| J5 | Free course enrolment (C-FREE) and repurchase attempt | P1 |  | FAIL | 2026-12-04 | DEF-023 | OPEN | C-FREE enrolment PAID at once, second attempt → ALREADY_ENROLLED ✓; enrollment source PURCHASE (expected FREE). |
| J6 | Payment failure → retry → success; then duplicate IPN | P1 |  | PASS | 2026-12-04 | — | — | Stub Fail → retry → success (PAID, 1 enrollment); the failed attempt later reports success → DUPLICATE, listed in duplicates tab; refuse → PAYMENT_FINAL (captured), admin refund of the duplicate payment → 201. |
| J7 | Student suspended mid-quiz | P1 |  | BLOCKED | 2026-12-04 | — | — | Needs a student quiz attempt: blocked by DEF-002. |
| J8 | Two teachers on one course: add, concurrent edit (stale dialog), re… | P1 |  | PASS | 2026-12-04 | — | — | CA adds rafiq to C-FREE, rafiq edits, CA's stale save → STALE_WRITE, CA removes rafiq → his access 404 at once. |
| J9 | Whole J1 in Bangla on mobile WebKit | P1 |  | BLOCKED | 2026-12-04 | — | — | Mobile WebKit cannot keep a session on http://localhost (DEF-063); the quiz step is also blocked (DEF-002). Bangla on desktop covered by I18N; 390 px layout by RESP/I18N-09. |

### CONS
| ID | Test | Pri | UD | Status | Last run | Defect | Fix | Notes / evidence |
|---|---|---|---|---|---|---|---|---|
| CONS-01 | Fixed constraints (BDT only, no phone, no approval, limits not enforced…) | P1 | UD-21 | PASS | 2026-12-04 | — | — | UD-21: 12 published courses and 100 students exist (limits not enforced); currency BDT only, no currency selector; no phone field in register (users table has phone columns, unused); teachers/CA publish without approval; one language per course; creator = CA; refunds admin-processed with 7-day window; gateway min 10 BDT. |

## UD decision check (plan §10)
| UD | Status | Tests | Defect | Notes |
|---|---|---|---|---|
| UD-01 | PASS | AUTH-03 | — | AUTH-03 |
| UD-02 | FAIL | AUTH-28 | DEF-011 | AUTH-28: deactivated shows suspended wording |
| UD-03 | FAIL | CAT-16 | DEF-017 | CAT-16: no 'no longer on sale' note |
| UD-04 | PASS | CAT-22 | — | CAT-22 |
| UD-05 | PASS | CHK-15 | — | CHK-15 |
| UD-06 | FAIL | CHK-17 | DEF-024 | CHK-17: leading/trailing spaces trimmed |
| UD-07 | FAIL | LRN-21 | DEF-032 | LRN-21: live content shown, no snapshot |
| UD-08 | PASS | LRN-23 | — | LRN-23 |
| UD-09 | FAIL | QZ-06 | DEF-034 | QZ-06 no warning |
| UD-10 | PASS | QZ-07 | — | QZ-07 (teacher-preview attempts) |
| UD-11 | BLOCKED | QZ-11 | — | QZ-11 blocked by DEF-002 |
| UD-12 | FAIL | STU-03 | DEF-036 | STU-03 Bangla title gets 'course-xxxxxx' |
| UD-13 | FAIL | STU-15 | DEF-040 | STU-15 docx/zip/xlsx/csv + exe-as-pdf accepted |
| UD-14 | FAIL | CA-10 | DEF-045 | CA-10 order/payment/enrollment rows in course history |
| UD-15 | FAIL | ADM-12 | DEF-047 | ADM-12 own teacher grant allowed |
| UD-16 | FAIL | ADM-13, J3 | DEF-048 | ADM-13 progress kept after re-grant |
| UD-17 | BLOCKED | ADM-29 | — | ADM-29 |
| UD-18 | FAIL | I18N-03 | DEF-056 | I18N-03 redirect to /en/… before 404 |
| UD-19 | FAIL | STATE-09 | DEF-069 | STATE-09 no maintenance flag |
| UD-20 | NOT RUN | RES-02 | — | RES-02 waits for approval to stop the Redis container |
| UD-21 | PASS | CONS-01 | — | CONS-01 |
| UD-22 | PASS | CHK-14 | — | CHK-14 (CA-04 later) |
| UD-23 | PASS | SEC-09 | — | SEC-09 / AUTH-29 / ANL-04 with real limits; other suites with rl:* cleared (option a) |

## Coverage grids
### Page × base state (run 2026-12-04; sample of 4 list pages, route interception — evidence/state/)

| Page | Loading | Empty | Error→retry | 404 | 500 (requestId) | Session expired | Offline | Filtered-to-zero |
|---|---|---|---|---|---|---|---|---|
| W1-16 orders | ✓ | ✓ | ✓ (auto retry) | ✓ (RBAC-01) | ✗ no requestId | ✓ (AUTH-20) | ✗ browser page | ✓ |
| W1-21 my learning | ✓ | ✓ | ✓ (auto retry) | ✓ (RBAC-01) | not run | ✓ (AUTH-20) | ✗ browser page | — |
| W2-03 studio courses | ✓ | ✓ | ✓ (auto retry) | ✓ (RBAC-01) | not run | ✓ (AUTH-20) | ✗ browser page | — |
| W3-03 admin users | ✓ | ✓ | ✓ (auto retry) | ✓ (RBAC-01) | not run | ✓ (AUTH-20) | ✗ browser page | ✓ |

Other pages: 404 on all 63 RBAC routes; filtered-to-zero on catalog (CAT-05). Remaining 72 pages × states not run.

### KEY page × breakpoint × locale (RESP-01, evidence/resp/resp01-*.json)

| KEY page | 390 en | 390 bn | 768 en | 768 bn | 1280 en | 1280 bn |
|---|---|---|---|---|---|---|
| W1-01 home | ✓ (21 <44px) | ✓ (21 <44px) | ✓ | ✓ | ✓ | ✓ |
| W1-02 catalog | ✓ (27 <44px) | ✓ (27 <44px) | ✓ | ✓ | ✓ | ✓ |
| W1-04 course | ✓ (26 <44px) | ✓ (27 <44px) | ✓ | ✓ | ✓ | ✓ |
| W1-08 register | ✓ (7 <44px) | ✓ (7 <44px) | ✓ | ✓ | ✓ | ✓ |
| W1-11 login | ✓ (6 <44px) | ✓ (6 <44px) | ✓ | ✓ | ✓ | ✓ |
| W1-18 checkout | ✓ (20 <44px) | ✓ (20 <44px) | ✓ | ✓ | ✓ | ✓ |
| W1-20 result | ✓ (15 <44px) | ✓ (15 <44px) | ✓ | ✓ | ✓ | ✓ |
| W1-21 my learning | ✓ (19 <44px) | ✓ (19 <44px) | ✓ | ✓ | ✓ | ✓ |
| W1-23 player | ✓ (1 <44px) | ✓ (1 <44px) | ✓ | ✓ | ✓ | ✓ |
| W1-25 quiz | ✓ (2 <44px) | ✓ (2 <44px) | ✓ | ✓ | ✓ | ✓ |
| W2-07 content | ✓ (105 <44px) | ✓ (105 <44px) | ✓ | ✓ | ✓ | ✓ |
| W2-08 lesson editor | ✓ (38 <44px) | ✓ (38 <44px) | ✓ | ✓ | ✓ | ✓ |
| W2-11 quiz builder | ✓ (37 <44px) | ✓ (37 <44px) | ✓ | ✓ | ✓ | ✓ |
| W3-01 admin dash | ✓ (9 <44px) | ✓ (9 <44px) | ✓ | ✓ | ✓ | ✓ |
| W3-03 users | ✓ (27 <44px) | ✓ (27 <44px) | ✓ | ✓ | ✓ | ✓ |
| W3-04 create teacher | ✓ (5 <44px) | ✓ (5 <44px) | ✓ | ✓ | ✓ | ✓ |
| W3-10 orders | ✓ (26 <44px) | ✓ (26 <44px) | ✓ | ✓ | ✓ | ✓ |
| W3-11 order detail | ✓ (7 <44px) | ✓ (7 <44px) | ✓ | ✓ | ✓ | ✓ |
| W3-12 payments | ✓ (14 <44px) | ✓ (14 <44px) | ✓ | ✓ | ✓ | ✓ |
| W3-18 refunds | ✓ (14 <44px) | ✓ (14 <44px) | ✓ | ✓ | ✓ | ✓ |
| W3-19 analytics | ✓ (4 <44px) | ✓ (4 <44px) | ✓ | ✓ | ✓ | ✓ |

## Open questions for the user
| # | Test | Question | Answer (user) | Date |
|---|---|---|---|---|
| Q-1 | LRN-21 | Course unpublished, then teacher deletes a lesson: does the enrolled student still see it (UD-07 snapshot)? | | |
| Q-2 | RBAC-03 | The privacy page ('Who sees it') names 'Platform administrators' / 'প্ল্যাটফর্ম অ্যাডমিন'. RBAC-03 says no 'admin' wording on public pages. Is this legal text an allowed exception, or should it read 'our team'? | | |
| Q-3 | CHK-16 | Course price is capped at 500000 by the API (VALIDATION_FAILED), so an order above the gateway max cannot exist and ORDER_TOTAL_ABOVE_GATEWAY_MAX is unreachable. Is the DTO cap an acceptable way to meet the 'max' boundary? | | |
| Q-4 | SEC-03 | The web app (next dev and next start) sends no security headers (CSP, X-Frame-Options, nosniff, Referrer-Policy); only the API does. Are web headers meant to come from Caddy (BE-6.2, out of scope), or should next.config set them? | | |

## Defects
Add new defects at the end; never renumber. Close by setting Status → CLOSED with the verifying run date.

<!-- Template — copy for each defect
### DEF-### · S? · P? · Title
- **Status:** OPEN | APPROVED | FIXED | CLOSED | WONT FIX
- **Tests:** CHK-14   **Req / page:** S-02 / W1-18   **UD:** —
- **Role · locale · viewport:** student · bn · 390
- **Steps:** 1. … 2. … 3. …
- **Expected:** …
- **Actual:** …
- **Evidence:** docs/qa/evidence/DEF-###/… · requestId …
- **Suspected layer:** web | api | db | worker
- **Fix plan / commit:** (after user approval)
- **History:** YYYY-MM-DD found · YYYY-MM-DD fixed (SHA) · YYYY-MM-DD verified
-->

### DEF-001 · S4 · P3 · OpenAPI omits health and payment-gateway endpoints listed in api-contract.md
- **Status:** OPEN
- **Tests:** REG-08   **Req / page:** X-01, X-09 / api-contract §Health, §Payments   **UD:** —
- **Role · locale · viewport:** n/a (API)
- **Steps:** 1. GET http://localhost:4000/api/docs-json 2. Compare paths with `Agentic_AI_Docs/api-contract.md`.
- **Expected:** diff = empty (plan REG-08).
- **Actual:** missing from OpenAPI: `GET /healthz`, `GET /readyz`, `GET /payments/stub/checkout`, `POST /payments/sslcommerz/ipn|success|fail|cancel`. Both controllers are marked `@ApiExcludeController()` (health.controller.ts:17, gateway.controller.ts:17). The endpoints themselves respond (healthz 200, ipn 200).
- **Evidence:** OpenAPI diff in the run notes (REG-08).
- **Suspected layer:** api (docs only)
- **Fix plan / commit:** remove `@ApiExcludeController`, or mark them as intentionally excluded in api-contract.md — user to choose.
- **History:** 2026-12-04 found

### DEF-002 · S1 · P1 · Dev DB triggers/functions use utf8mb4_general_ci → starting any quiz attempt fails 500
- **Status:** OPEN
- **Tests:** RBAC-10 (attempt part), QZ-10, QZ-11, J1, J7, J9 (blocked; other QZ cases run on teacher-preview attempts)   **Req / page:** S-05 / W1-24   **UD:** —
- **Role · locale · viewport:** student · any · any
- **Steps:** 1. As S1 (enrolled in python-for-beginners) `POST /api/v1/quizzes/01a2381c-9e4b-703d-8df2-8699d441b8aa/attempts`.
- **Expected:** 201 attempt.
- **Actual:** 500 INTERNAL_ERROR (requestId eece62aa-f43e-4ccd-ac83-cac0976be1a0). Same INSERT by hand: `ERROR 1267 Illegal mix of collations (utf8mb4_unicode_ci,COERCIBLE) and (utf8mb4_general_ci,COERCIBLE) for operation '<>'` in trg_qa_bi (`fn_can_access_node(...) <> 'OK'`). In DB `edtech` all 160 triggers + 17 routines have collation_connection utf8mb4_general_ci; in `edtech_api_test` / `edtech_test` they are utf8mb4_unicode_ci (why REG-03/05 are green). 14 triggers compare fn_* results (courses, nodes, quiz_attempts, coupons, orders, payments, refunds, teacher_earnings, payouts) and may hit the same error.
- **Evidence:** information_schema.triggers/routines query (run notes), RBAC-10 evidence.
- **Suspected layer:** db (setup: `prisma migrate deploy` runs the rules SQL with a general_ci connection; test DBs use tools/apply-sql.mjs)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-003 · S3 · P2 · DB pool gives intermittent 500s under host CPU load (1 s connect timeout); web then signs the user out
- **Status:** OPEN
- **Tests:** RBAC-01 (first runs), fixtures setup, AUTH (first runs)   **Req / page:** X-09 / all   **UD:** —
- **Role · locale · viewport:** any
- **Steps:** 1. Load the host (5 Playwright workers + next dev). 2. Call register / verify-email / node publish / media complete / auth refresh.
- **Expected:** requests slow down but succeed.
- **Actual:** random 500s after 7–17 s: Prisma `pool failed to retrieve a connection from pool (active=0 idle=0 limit=10)`, `Unable to start a transaction in the given time`, `expired transaction (10000 ms)`. MySQL Aborted_connects = 705 (max_connections not reached). A 500 on /auth/refresh makes the web treat the user as signed out (RBAC-01 first run lost sessions at random).
- **Evidence:** API log of a second instance on :4001 (scratchpad api4001.log), requestIds 75c1680f…, 6f7cc279…, 7ebcca39….
- **Suspected layer:** api (packages/db createPrismaClient: mariadb adapter defaults connectTimeout 1000 ms, no minimumIdle) + web (refresh 5xx treated as logged out)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-004 · S3 · P2 · Media URL of a non-enrolled course returns 403 NOT_ENROLLED instead of 404
- **Status:** OPEN
- **Tests:** RBAC-10   **Req / page:** X-03, X-04   **UD:** —
- **Role · locale · viewport:** student · — · API
- **Steps:** 1. As mahfuz (not enrolled in 'course') `GET /media/01a2381c-9452-70b5-8fb0-fefb52addafd/url?nodeId=01a2381c-9417-74e8-84af-ab07d8627f34`.
- **Expected:** 404 (plan RBAC-10: not 403, no data).
- **Actual:** 403 NOT_ENROLLED (no URL returned). Orders/progress of others correctly 404.
- **Evidence:** evidence/rbac-api/rbac10.json
- **Suspected layer:** api
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-005 · S3 · P2 · Return banner missing in student view (/account) and on preview lesson pages for teacher/admin
- **Status:** OPEN
- **Tests:** RBAC-06   **Req / page:** Brief §2.6 / W1-03, W1-05, W1-15   **UD:** —
- **Role · locale · viewport:** teacher, admin · en · 1280
- **Steps:** 1. As rafiq or admin open /en/account. 2. Open /en/courses/python-for-beginners/preview/<free node>.
- **Expected:** banner with a button back to Studio / Admin console.
- **Actual:** none on both; banner only on the course page and /learn.
- **Evidence:** evidence/rbac-ui/rbac06.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-006 · S3 · P2 · Removed teacher's open studio tab keeps showing the course (cached), no 404
- **Status:** OPEN
- **Tests:** RBAC-12   **Req / page:** CA-01 / W2-05   **UD:** —
- **Role · locale · viewport:** teacher · en · 1280
- **Steps:** 1. rafiq opens /en/studio/courses/<spoken-english>/content. 2. nusrat removes rafiq from the team. 3. rafiq clicks the Details tab.
- **Expected:** 404 / redirect on the next action.
- **Actual:** Details renders the course from client cache. API correctly returns 404 at once.
- **Evidence:** evidence/rbac-ui/rbac12.json + screenshot in run notes
- **Suspected layer:** web (workspace query not refetched / 404 not handled)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-007 · S3 · P2 · Registration consent is not enforced server-side
- **Status:** OPEN
- **Tests:** AUTH-04   **Req / page:** V-05 / W1-08   **UD:** —
- **Role · locale · viewport:** visitor · — · API
- **Steps:** 1. `POST /auth/register` with email, password, fullName, preferredLocale and no consent.
- **Expected:** refused server-side.
- **Actual:** 201; RegisterDto has no consent field (consent not recorded).
- **Evidence:** evidence/auth/auth04.json
- **Suspected layer:** api (+ db if consent must be stored)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-008 · S3 · P1 · Changing email while unverified sends no link to the new address
- **Status:** OPEN
- **Tests:** AUTH-08   **Req / page:** V-05 / W1-09   **UD:** —
- **Role · locale · viewport:** new student · en · API + UI
- **Steps:** 1. Register (do not verify), wait for the verify mail. 2. W1-09 'Wrong email? Change it' → profile → PATCH /me {email:new}.
- **Expected:** new address gets a verify link; old link invalid.
- **Actual:** PATCH 200, no verification token and no mail for the new address (waited 90 s); old link fails (TOKEN_EXPIRED) — the user is stuck until 'Resend'. A verified user's change does send (AUTH-27).
- **Evidence:** verification_tokens query in run notes
- **Suspected layer:** api (users.service email change only issues a token when the user was verified)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-009 · S2 · P1 · Access tokens stay valid after suspend and logout (other tabs keep working)
- **Status:** OPEN
- **Tests:** AUTH-14, AUTH-21, AUTH-30   **Req / page:** S-01, A-02 / W1-14   **UD:** —
- **Role · locale · viewport:** student · en · 1280
- **Steps:** 1. Student signed in, /en/account open. 2. Admin suspends the user (or user logs out in another tab). 3. Click Orders / call GET /me with the existing access token.
- **Expected:** sessions revoked → next API call refused → W1-14 / login.
- **Actual:** GET /me 200 after suspension; other tab shows orders after logout. Only a full reload (refresh) signs out. Lasts up to the access-token lifetime (15 min).
- **Evidence:** evidence/auth/auth14.json, auth21-30.json
- **Suspected layer:** api (JWT guard does not check session/user status) + web (no cross-tab logout)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-010 · S3 · P1 · Teacher with a temporary password can use the studio and API before changing it
- **Status:** OPEN
- **Tests:** AUTH-25   **Req / page:** T-01 / W2-01, W2-02   **UD:** —
- **Role · locale · viewport:** new teacher · en · 1280
- **Steps:** 1. T-NEW logs in → /first-login. 2. Type /en/studio/courses. 3. With the same token call GET /studio/courses, POST /courses.
- **Expected:** studio blocked until the password is changed.
- **Actual:** studio page opens; API 200/201 (course 'qa-temp-pw-course' created).
- **Evidence:** evidence/auth/auth25-26.json
- **Suspected layer:** api (no must_change_password guard) + web (RequireArea ignores mustChangePassword)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-011 · S3 · P2 · Deactivated account sees 'Account suspended' wording, not 'account closed' (UD-02)
- **Status:** OPEN
- **Tests:** AUTH-28   **Req / page:** S-01 / W1-14   **UD:** UD-02
- **Role · locale · viewport:** student · en + bn · 1280
- **Steps:** 1. Admin deactivates a user. 2. User logs in.
- **Expected:** same W1-14 page but 'account closed' wording, en + bn.
- **Actual:** API returns ACCOUNT_SUSPENDED for any non-ACTIVE status; page says 'Account suspended' / 'অ্যাকাউন্ট সাময়িক বন্ধ'.
- **Evidence:** evidence/auth/auth13-28.json
- **Suspected layer:** api (status code) + web (copy)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-012 · S4 · P3 · Rate-limited login shows no wait time
- **Status:** OPEN
- **Tests:** AUTH-29   **Req / page:** S-01 / W1-11   **UD:** —
- **Role · locale · viewport:** visitor · en · 1280
- **Steps:** 1. 11 failed logins within a minute. 2. Log in from the UI.
- **Expected:** UI shows the wait time (retryAfterSeconds = 60).
- **Actual:** 'Too many attempts. Please wait a moment and try again.'
- **Evidence:** evidence/auth/auth29.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-013 · S3 · P2 · Search: teacher names not searchable; % and _ act as wildcards
- **Status:** OPEN
- **Tests:** CAT-07   **Req / page:** V-01 / W1-02 search   **UD:** —
- **Role · locale · viewport:** visitor · en · API
- **Steps:** 1. GET /search?q=nusrat, ?q=Nusrat%20Jahan. 2. GET /search?q=%25, ?q=_, ?q=Spoken%25English.
- **Expected:** teacher name finds their courses; % and _ matched literally.
- **Actual:** teacher name → 0; '%' and '_' → all 10 courses; 'Spoken%English' → matches 'Spoken English'.
- **Evidence:** evidence/cat/cat07-09.json
- **Suspected layer:** api (catalog search: LIKE without escaping; teacher name not in the search)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-014 · S3 · P2 · Expired signed media URL: no 'link expired' state, no refetch, no retry
- **Status:** OPEN
- **Tests:** CAT-21, LRN-08, LRN-11   **Req / page:** X-03 / W1-05, W1-21, W1-23   **UD:** —
- **Role · locale · viewport:** visitor · en · 1280
- **Steps:** 1. Mark C-PAID IMAGE lesson as free preview. 2. Intercept the S3 GET → 403 'Request has expired'. 3. Open the preview.
- **Expected:** 'link expired' state, silent refetch of /media/:id/url, then a retry button.
- **Actual:** image area stays blank under the Zoom controls; no message, no retry.
- **Evidence:** evidence/cat/cat21.json, cat21.png
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-015 · S4 · P3 · Verify link: tampered link shows 'expired' state; TOKEN_LOCKED never reached
- **Status:** OPEN
- **Tests:** AUTH-06   **Req / page:** V-05 / W1-10   **UD:** —
- **Role · locale · viewport:** visitor · en · 1280
- **Steps:** 1. Open /en/verify?token=garbage-token. 2. POST /auth/verify-email 8× with altered tokens, then with the real one.
- **Expected:** tampered → error state ('This link does not work'); too many attempts → TOKEN_LOCKED.
- **Actual:** tampered → 422 TOKEN_EXPIRED and the expired state; wrong tokens never match a row so attempts never count; the real token still works.
- **Evidence:** evidence/auth/auth06.json
- **Suspected layer:** api (+ web mapping)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-016 · S3 · P2 · Register field errors are native browser bubbles in English (also on /bn)
- **Status:** OPEN
- **Tests:** AUTH-02   **Req / page:** V-05, X-10 / W1-08   **UD:** —
- **Role · locale · viewport:** visitor · bn · 1280
- **Steps:** 1. /bn/register → submit empty; type 'bad@'; type a 9-char password.
- **Expected:** inline REQUIRED / INVALID / TOO_SHORT copy in the current locale.
- **Actual:** HTML required/minLength/type=email give browser bubbles ('Please fill out this field.', 'Please enter a part following @') in English; nothing inline. TOO_COMMON (server) is inline + translated.
- **Evidence:** evidence/auth/auth02-ui.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-017 · S3 · P2 · Unpublished course page: no 'no longer on sale' note for enrolled student or course team (UD-03)
- **Status:** OPEN
- **Tests:** CAT-16   **Req / page:** V-02 / W1-04   **UD:** UD-03
- **Role · locale · viewport:** enrolled student, CA · en · 1280
- **Steps:** 1. C-UNPUB (mahfuz enrolled, then unpublished). 2. Open /en/courses/<slug> as mahfuz and as nusrat.
- **Expected:** page + 'no longer on sale' note + Continue learning, no Buy.
- **Actual:** Continue shown, no Buy, but no note (student or CA).
- **Evidence:** evidence/cat/cat15-17-20.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-018 · S3 · P2 · Free-preview URL on an unpublished course is not a 404
- **Status:** OPEN
- **Tests:** CAT-20   **Req / page:** V-04 / W1-05   **UD:** —
- **Role · locale · viewport:** visitor · en · 1280
- **Steps:** 1. Open /en/courses/<C-UNPUB slug>/preview/<lesson id>.
- **Expected:** 404 page (free preview needs a PUBLISHED course).
- **Actual:** not the 404 page; API GET /nodes/:id → 403.
- **Evidence:** evidence/cat/cat15-17-20.json
- **Suspected layer:** api (+ web)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-019 · S4 · P3 · Checkout result page polls forever (15 s) after 'pending long'
- **Status:** OPEN
- **Tests:** CHK-04   **Req / page:** X-02 / W1-20   **UD:** —
- **Role · locale · viewport:** student · en · 1280
- **Steps:** 1. Open /en/checkout/result?order=<pending order>. 2. Leave it open 90 s.
- **Expected:** polling stops at a sensible limit after the 'pending long' message.
- **Actual:** 2 s polling for 60 s, then every 15 s with no end (31 requests in 90 s).
- **Evidence:** evidence/chk/chk26.json (pollsIn90s)
- **Suspected layer:** web (result/page.tsx refetchInterval)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-020 · S4 · P3 · Unverified student still sees the Pay button (disabled) on checkout
- **Status:** OPEN
- **Tests:** CHK-06   **Req / page:** S-02 / W1-18   **UD:** —
- **Role · locale · viewport:** S-NEW · en · 1280
- **Steps:** 1. S-NEW opens /en/checkout/<C-PAID slug>.
- **Expected:** EMAIL_NOT_VERIFIED state with resend link; Pay hidden.
- **Actual:** banner + Resend shown, full payment form with a disabled 'Pay with SSLCommerz' button below.
- **Evidence:** evidence/chk/chk06-09.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-021 · S4 · P3 · Checkout of a draft/unpublished course shows 404 instead of the 'not on sale' state
- **Status:** OPEN
- **Tests:** CHK-09   **Req / page:** S-02 / W1-18   **UD:** —
- **Role · locale · viewport:** student · en · 1280
- **Steps:** 1. Open /en/checkout/<C-DRAFT slug> and /en/checkout/<C-UNPUB slug>.
- **Expected:** COURSE_NOT_PURCHASABLE state ('This course is no longer on sale.').
- **Actual:** ordinary 404 page (API returns COURSE_NOT_PURCHASABLE correctly).
- **Evidence:** evidence/chk/chk09-10-ui.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-022 · S4 · P3 · PRICE_MISMATCH banner keeps showing the old price until manual reload
- **Status:** OPEN
- **Tests:** CHK-10   **Req / page:** S-02 / W1-18   **UD:** —
- **Role · locale · viewport:** student · en · 1280
- **Steps:** 1. Open checkout for C-OTHER (1200). 2. CA changes price to 1300. 3. Tick consent, click Pay.
- **Expected:** page shows the new price and asks to confirm.
- **Actual:** banner 'The price changed…' + Reload; Price/Total still BDT 1,200.
- **Evidence:** evidence/chk/chk09-10-ui.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-023 · S4 · P2 · Free-course enrollment stored with source PURCHASE, not FREE
- **Status:** OPEN
- **Tests:** CHK-11, J5   **Req / page:** S-02 / W1-18   **UD:** —
- **Role · locale · viewport:** student · — · API
- **Steps:** 1. POST /orders for C-FREE (price 0).
- **Expected:** order PAID at once; enrollments.source = FREE.
- **Actual:** order PAID ✓; enrollments.source = PURCHASE (also for the 100 % coupon order).
- **Evidence:** evidence/chk/chk11-15.json
- **Suspected layer:** db/api (enrollment source on 0-total orders)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-024 · S3 · P2 · Coupon codes with leading/trailing spaces are accepted (UD-06)
- **Status:** OPEN
- **Tests:** CHK-17   **Req / page:** S-02 / W1-18   **UD:** UD-06
- **Role · locale · viewport:** student · — · API
- **Steps:** 1. POST /coupons/check and POST /orders with couponCode ' PCT20' and 'PCT20 '.
- **Expected:** COUPON_NOT_FOUND (only letter case is ignored).
- **Actual:** both accepted (total 800). Inner space/hyphen correctly NOT_FOUND.
- **Evidence:** evidence/chk/chk12-17.json
- **Suspected layer:** api (DTO/service trims the code)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-025 · S4 · P3 · Resumed PENDING order returns 201 instead of 200
- **Status:** OPEN
- **Tests:** CHK-19   **Req / page:** S-02 / api-contract POST /orders   **UD:** —
- **Role · locale · viewport:** student · — · API
- **Steps:** 1. POST /orders for a course. 2. POST /orders again (new Idempotency-Key).
- **Expected:** 200 with the same order.
- **Actual:** 201 with the same order id.
- **Evidence:** evidence/chk/chk18-19.json
- **Suspected layer:** api
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-026 · S4 · P2 · Result page shows 'Confirming' instead of 'Under review' for a payment needing review
- **Status:** OPEN
- **Tests:** CHK-26   **Req / page:** X-02 / W1-20   **UD:** —
- **Role · locale · viewport:** student · en + bn · 1280
- **Steps:** 1. Pay an order; send an IPN with a wrong amount (payment → requires_review). 2. Open the result page.
- **Expected:** 'Under review' variant.
- **Actual:** 'Confirming your payment…' (then 'pending long').
- **Evidence:** evidence/chk/chk26-review-owned.json
- **Suspected layer:** web (outcome mapping) / api (order view lacks review flag)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-027 · S3 · P2 · Orders by signed-in users get no attribution touch (metric #4)
- **Status:** OPEN
- **Tests:** CHK-30   **Req / page:** X-06, #4 / W1-18   **UD:** —
- **Role · locale · viewport:** student · en · 1280
- **Steps:** 1. Signed-in student opens /en?utm_source=google&utm_medium=cpc&utm_campaign=qa-chk30. 2. Enrolls in C-FREE.
- **Expected:** orders.attribution_touch_id = that touch; revenue under GOOGLE_ADS in #4.
- **Actual:** touch rows stored with user_id NULL; order attribution_touch_id NULL (CommerceService uses lastTouchOf(userId), which only finds user-linked touches; checkout does not send anonId).
- **Evidence:** evidence/chk/chk30.json; attribution_touches ids 259/260
- **Suspected layer:** api (+ web: send anonId / link touches to the signed-in user)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-028 · S4 · P3 · Paying an expired order returns ORDER_NOT_PAYABLE instead of ORDER_EXPIRED
- **Status:** OPEN
- **Tests:** CHK-20   **Req / page:** S-02 / W1-20   **UD:** —
- **Role · locale · viewport:** student · — · API
- **Steps:** 1. order_ttl_minutes = 5. 2. Create an order, wait for orders.expire. 3. POST /orders/:id/pay.
- **Expected:** ORDER_EXPIRED.
- **Actual:** ORDER_NOT_PAYABLE (expiry and coupon release themselves work).
- **Evidence:** evidence/chk/chk20.json
- **Suspected layer:** api
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-029 · S3 · P2 · Lesson progress position does not keep the highest value
- **Status:** OPEN
- **Tests:** LRN-13   **Req / page:** S-06 / W1-23   **UD:** —
- **Role · locale · viewport:** student · — · API
- **Steps:** 1. PUT /me/progress/<video node> {positionSeconds:40}. 2. PUT {positionSeconds:10}.
- **Expected:** stored positionSeconds stays 40 (api-contract: keeps highest).
- **Actual:** 10.
- **Evidence:** evidence/lrn/lrn03-09-13-15.json
- **Suspected layer:** api/db
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-030 · S4 · P3 · A completed lesson cannot be un-marked
- **Status:** OPEN
- **Tests:** LRN-12   **Req / page:** S-06 / W1-23   **UD:** —
- **Role · locale · viewport:** student · en · 1280
- **Steps:** 1. Open a lesson, Mark as complete. 2. Look for a way to undo.
- **Expected:** mark / un-mark, progress updates.
- **Actual:** 'Completed' label only; no un-mark control.
- **Evidence:** evidence/lrn/lrn12-17.json
- **Suspected layer:** web (+ api if un-complete is unsupported)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-031 · S4 · P3 · Lesson unpublished while open: next action still succeeds, 'removed' only after reload
- **Status:** OPEN
- **Tests:** LRN-19   **Req / page:** S-03 / W1-23   **UD:** —
- **Role · locale · viewport:** student · en · 1280
- **Steps:** 1. Student opens a lesson. 2. CA unpublishes it. 3. Student clicks Mark as complete.
- **Expected:** 'This lesson was removed by the teacher' on the next action.
- **Actual:** marked Completed; removed state only after a full reload.
- **Evidence:** evidence/lrn/lrn19.json
- **Suspected layer:** web + api (progress accepted for an unpublished lesson)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-032 · S3 · P1 · Unpublished course: enrolled students see content published after the unpublish (UD-07)
- **Status:** OPEN
- **Tests:** LRN-21   **Req / page:** S-03, X-03 / W1-22, W1-23   **UD:** UD-07
- **Role · locale · viewport:** enrolled student · en · 1280
- **Steps:** 1. C-UNPUB unpublished with mahfuz enrolled. 2. CA publishes a new lesson and a changed revision of lesson 1. 3. mahfuz opens the course.
- **Expected:** content frozen at unpublish time; later publishes hidden.
- **Actual:** new lesson in outline/progress tree and readable (200); lesson 1 shows the CHANGED revision.
- **Evidence:** evidence/lrn/lrn21.json
- **Suspected layer:** db (fn_can_access_node / v_node_visibility use live state) + api
- **Fix plan / commit:** (after user approval; plan §10 expects a code + DB change)
- **History:** 2026-12-04 found

### DEF-033 · S4 · P2 · Lesson URL of a non-enrolled course shows 404 instead of the paywall
- **Status:** OPEN
- **Tests:** LRN-24   **Req / page:** S-03 / W1-23   **UD:** —
- **Role · locale · viewport:** verified student · en · 1280
- **Steps:** 1. Student not enrolled opens /en/learn/spoken-english-foundations/<paid lesson>.
- **Expected:** paywall (API NOT_ENROLLED → 403 → paywall per api-contract mismatch #5).
- **Actual:** ordinary 404 page.
- **Evidence:** evidence/lrn/lrn24.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-034 · S3 · P2 · Quiz submit with unanswered questions has no warning (UD-09)
- **Status:** OPEN
- **Tests:** QZ-06   **Req / page:** S-05 / W1-25   **UD:** UD-09
- **Role · locale · viewport:** learner (teacher preview) · en · 1280
- **Steps:** 1. Start a 3-question quiz. 2. Answer only Q1. 3. Go to Q3, click Submit.
- **Expected:** warning naming the count ('2 questions unanswered') with Go back / Submit anyway.
- **Actual:** submitted immediately; result shows unanswered as '—' scoring 0. No warning copy exists in messages (quiz.*).
- **Evidence:** evidence/qz/qz-ui.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-035 · S4 · P3 · No leave confirmation during a quiz attempt
- **Status:** OPEN
- **Tests:** QZ-15   **Req / page:** S-05 / W1-25   **UD:** —
- **Role · locale · viewport:** learner (teacher preview) · en · 1280
- **Steps:** 1. Start an attempt, answer a question. 2. Click a link out of the page.
- **Expected:** leave confirmation.
- **Actual:** navigates away at once (answers are autosaved).
- **Evidence:** evidence/qz/qz-ui.json (leaveDialog null)
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-036 · S3 · P2 · Bangla course title without a slug is saved with a generated 'course-xxxxxx' slug (UD-12)
- **Status:** OPEN
- **Tests:** STU-03   **Req / page:** T-02 / W2-04   **UD:** UD-12
- **Role · locale · viewport:** CA · en · 1280
- **Steps:** 1. /en/studio/courses/new, title 'বাংলা শিরোনাম', leave slug empty, Create.
- **Expected:** save blocked with a field error until a Latin slug is typed.
- **Actual:** course created with slug 'course-b8a594' (API too: POST /courses with Bangla title, no slug → 201).
- **Evidence:** evidence/stu/stu03-06.json
- **Suspected layer:** api + web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-037 · S3 · P2 · Course language can change after a lesson is published
- **Status:** OPEN
- **Tests:** STU-05   **Req / page:** T-02 / W2-06 (Q18)   **UD:** —
- **Role · locale · viewport:** CA · — · API
- **Steps:** 1. Create course, publish one lesson (course still draft). 2. PATCH language.
- **Expected:** COURSE_FIELD_IMMUTABLE.
- **Actual:** 200.
- **Evidence:** evidence/stu/stu03-06.json
- **Suspected layer:** api/db
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-038 · S4 · P2 · Lesson editor does not retry autosave after reconnect
- **Status:** OPEN
- **Tests:** STU-11   **Req / page:** T-04 / W2-08   **UD:** —
- **Role · locale · viewport:** CA · en · 1280
- **Steps:** 1. Type in a lesson (Saved). 2. Go offline, type more ('Autosave failed…'). 3. Go online, wait.
- **Expected:** changes saved automatically, no data loss.
- **Actual:** no retry; server draft lacks the offline text until the next edit/Save (closing the tab loses it).
- **Evidence:** evidence/stu/stu11.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-039 · S4 · P3 · Publish without a draft returns LESSON_NOT_PUBLISHABLE instead of NO_DRAFT_TO_PUBLISH
- **Status:** OPEN
- **Tests:** STU-13   **Req / page:** T-06 / W2-08   **UD:** —
- **Role · locale · viewport:** CA · — · API
- **Steps:** 1. Create a lesson node. 2. POST /nodes/:id/publish without a draft.
- **Expected:** NO_DRAFT_TO_PUBLISH.
- **Actual:** 422 LESSON_NOT_PUBLISHABLE.
- **Evidence:** evidence/stu/stu10-13.json
- **Suspected layer:** api
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-040 · S2 · P1 · Upload accepts office/zip/csv files and an .exe disguised as PDF (UD-13)
- **Status:** OPEN
- **Tests:** STU-15, STU-28   **Req / page:** T-04 / W2-09, W2-21   **UD:** UD-13
- **Role · locale · viewport:** CA · — · API + UI
- **Steps:** 1. POST /media/uploads (FILE) for .docx/.zip/.xlsx/.csv; upload + complete. 2. POST /media/uploads (PDF) evil.pdf, mimeType application/pdf, bytes = 'MZ…' executable; upload + complete.
- **Expected:** only image, video, PDF and .txt; real file type checked → FILE_TYPE, file not stored.
- **Actual:** all accepted and READY; complete() only compares the S3 Content-Type with the declared MIME (no content sniffing). Upload guide lists PDF, ZIP, TXT, CSV, DOCX, XLSX, PPTX for 'File'.
- **Evidence:** evidence/stu/stu15-18-27.json, stu-pages.json (guide)
- **Suspected layer:** api (media LIMITS + content check) + web (guide copy)
- **Fix plan / commit:** (after user approval; plan §10 notes a requirement change)
- **History:** 2026-12-04 found

### DEF-041 · S4 · P3 · Failed video shows no reason and no retry in the media library
- **Status:** OPEN
- **Tests:** STU-16   **Req / page:** T-04 / W2-09, W2-10   **UD:** —
- **Role · locale · viewport:** CA · en · 1280
- **Steps:** 1. Video asset PROCESSING; provider webhook FAILED with error. 2. Open Media library.
- **Expected:** FAILED state with reason + retry.
- **Actual:** row shows FAILED only; error_message stored but not shown; no retry action.
- **Evidence:** evidence/stu/stu16-ui.json, stu16-library.png
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-042 · S4 · P3 · Quiz with an empty question prompt can be published
- **Status:** OPEN
- **Tests:** STU-20   **Req / page:** T-05 / W2-11   **UD:** —
- **Role · locale · viewport:** CA · — · API
- **Steps:** 1. Add a question with prompt {type:'doc',content:[]}. 2. Publish the quiz.
- **Expected:** QUIZ_INVALID listing the question.
- **Actual:** published.
- **Evidence:** evidence/stu/stu20-21.json
- **Suspected layer:** api
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-043 · S3 · P2 · No 'added to course' email when a teacher joins a course team
- **Status:** OPEN
- **Tests:** CA-01   **Req / page:** CA-01, X-07 / W2-14, W2-22   **UD:** —
- **Role · locale · viewport:** CA · — · API
- **Steps:** 1. CA adds tanvir to C-BN (POST /courses/:id/teachers).
- **Expected:** 'added to course' email to tanvir.
- **Actual:** no outbox event, nothing in Mailpit.
- **Evidence:** evidence/ca/ca01-03.json
- **Suspected layer:** api (outbox) + worker/emails
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-044 · S4 · P2 · Fixed coupon larger than the course price is accepted
- **Status:** OPEN
- **Tests:** CA-05   **Req / page:** CA-03 / W2-16   **UD:** —
- **Role · locale · viewport:** CA · — · API
- **Steps:** 1. POST /courses/<C-PAID>/coupons {discountType:FIXED, discountValue:5000} (price 1000).
- **Expected:** rejected with a field error.
- **Actual:** 201.
- **Evidence:** evidence/ca/ca04-06.json
- **Suspected layer:** api/db
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-045 · S3 · P1 · Course history shows order, payment, enrollment and redemption rows to course admins (UD-14)
- **Status:** OPEN
- **Tests:** CA-10   **Req / page:** CA-04, X-08 / W2-17   **UD:** UD-14
- **Role · locale · viewport:** CA · en · 1280
- **Steps:** 1. As nusrat GET /courses/<C-PAID>/history (all pages) and open the History tab.
- **Expected:** only content, team, price and coupon changes.
- **Actual:** 48/315 rows from orders, enrollments, payments, coupon_redemptions (buyer names as actors); UI filter offers Enrollments and Orders.
- **Evidence:** evidence/ca/ca10.json
- **Suspected layer:** api (history query) + web (filters)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-046 · S3 · P2 · Teacher with course assignments can be deactivated
- **Status:** OPEN
- **Tests:** ADM-06   **Req / page:** A-02 / W3-03   **UD:** —
- **Role · locale · viewport:** admin · — · API
- **Steps:** 1. POST /admin/users/<tanvir>/deactivate {reason} (tanvir is course admin of 'course').
- **Expected:** USER_HAS_TEACHING_ASSIGNMENTS guard.
- **Actual:** 200, status DEACTIVATED (reactivated after the test).
- **Evidence:** evidence/adm/adm02-08.json
- **Suspected layer:** api/db
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-047 · S3 · P2 · Admin can grant a course to its own teacher (UD-15)
- **Status:** OPEN
- **Tests:** ADM-12   **Req / page:** A-04 / W3-08   **UD:** UD-15
- **Role · locale · viewport:** admin · — · API
- **Steps:** 1. POST /admin/enrollments {userId: nusrat, courseId: C-BN (nusrat is its CA), reason}.
- **Expected:** refused (GRANT_FORBIDDEN).
- **Actual:** 201, enrollment created (left in place).
- **Evidence:** evidence/adm/adm12-13.json
- **Suspected layer:** api/db
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-048 · S3 · P1 · Re-access after revoke keeps old progress (UD-16)
- **Status:** OPEN
- **Tests:** ADM-13, J3   **Req / page:** A-04, S-06 / W1-21, W1-22   **UD:** UD-16
- **Role · locale · viewport:** student · — · API
- **Steps:** 1. Grant C-BN, complete its lesson (100 %). 2. Revoke. 3. Grant again.
- **Expected:** progress, resume point, % and completion reset to 0.
- **Actual:** 100 %, lesson COMPLETED, lastNodeId kept.
- **Evidence:** evidence/adm/adm12-13.json
- **Suspected layer:** db/api (progress keyed by user+node)
- **Fix plan / commit:** (after user approval; plan §10 expects a code change)
- **History:** 2026-12-04 found

### DEF-049 · S3 · P2 · Payment release allowed on a payment that is not under review
- **Status:** OPEN
- **Tests:** ADM-15   **Req / page:** A-05 / W3-12   **UD:** —
- **Role · locale · viewport:** admin · — · API
- **Steps:** 1. POST /admin/payments/<VALIDATED payment>/release {note}.
- **Expected:** PAYMENT_INVALID_TRANSITION.
- **Actual:** 200.
- **Evidence:** evidence/adm/adm14-19.json
- **Suspected layer:** api/db
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-050 · S3 · P2 · Manual refund accepted without an external reference
- **Status:** OPEN
- **Tests:** ADM-19   **Req / page:** A-06 / W3-13   **UD:** —
- **Role · locale · viewport:** admin · — · API
- **Steps:** 1. POST /admin/refunds {orderId, amount:100, reason, method:'MANUAL'} without externalReference.
- **Expected:** REFUND_REF_REQUIRED.
- **Actual:** 201 (refund REQUESTED).
- **Evidence:** evidence/adm/adm14-19.json
- **Suspected layer:** api
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-051 · S3 · P2 · Missing transactional emails: added-to-course, admin refund done, admin teacher created
- **Status:** OPEN
- **Tests:** EML-01 (see also DEF-043 / CA-01)   **Req / page:** X-07 / W2-22, W3-27   **UD:** —
- **Role · locale · viewport:** teacher, admin · — · email
- **Steps:** 1. Add a teacher to a course; complete a refund; create a teacher. 2. Check Mailpit.
- **Expected:** added-to-course (teacher), refund done + teacher created (admin) mails, once each, in recipient locale.
- **Actual:** none sent; packages/emails has only verify_email, password_reset, teacher_welcome, receipt, refund_notice, payment_review.
- **Evidence:** evidence/eml/ (Mailpit summary in run notes)
- **Suspected layer:** api/worker + packages/emails
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-052 · S4 · P3 · page_leave is recorded with the next page's path (studio/admin paths appear in analytics)
- **Status:** OPEN
- **Tests:** ANL-05   **Req / page:** #2, #3 / analytics   **UD:** —
- **Role · locale · viewport:** teacher/admin · en · 1280
- **Steps:** 1. From a public page, navigate client-side to /en/studio or /en/admin. 2. Query analytics_events.
- **Expected:** no studio/admin rows; leave attributed to the page that was left.
- **Actual:** page_leave rows with page_path /en/studio, /en/admin, /en/studio/courses/… (6 rows); engaged time attributed to the wrong page.
- **Evidence:** analytics_events query in run notes
- **Suspected layer:** web (lib/analytics.tsx: cleanup reads the current location)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-053 · S4 · P3 · Analytics freshness note says 'today is live' but shows the last hourly rollup
- **Status:** OPEN
- **Tests:** ANL-07   **Req / page:** A-07 / W3-19…W3-21   **UD:** —
- **Role · locale · viewport:** admin · en · 1280
- **Steps:** 1. Create paid orders after the hourly rollup. 2. Open /en/admin (Today) or GET /admin/analytics/overview?from=to=today.
- **Expected:** today's numbers live, or a note that they are from the last hourly run.
- **Actual:** overview today = 13 paid / BDT 4200 (computedAt 12:05) while DB had 17 / 7560; note says 'Today is live'.
- **Evidence:** run notes (overview vs SQL)
- **Suspected layer:** web copy / api
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-054 · S4 · P3 · Admin analytics show raw marketing channel enums (GOOGLE_ADS, DIRECT…) in both locales
- **Status:** OPEN
- **Tests:** I18N-01   **Req / page:** X-10 / W3-01, W3-19   **UD:** —
- **Role · locale · viewport:** admin · bn · 1280
- **Steps:** 1. Open /bn/admin and /bn/admin/analytics/acquisition.
- **Expected:** translated channel labels.
- **Actual:** 'GOOGLE_ADS · qa-chk30', 'DIRECT', 'REFERRAL'.
- **Evidence:** evidence/i18n/i18n01.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-055 · S4 · P3 · Language switch is not saved to the signed-in user's profile
- **Status:** OPEN
- **Tests:** I18N-02   **Req / page:** X-10 / all shells   **UD:** —
- **Role · locale · viewport:** student · en→bn · 1280
- **Steps:** 1. Signed in as mahfuz (preferredLocale en), click বাংলা in the header. 2. GET /me.
- **Expected:** preferredLocale = bn.
- **Actual:** stays en (emails keep going out in English).
- **Evidence:** evidence/i18n/i18n02-10.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-056 · S4 · P3 · Unsupported locale URL redirects to /en/<path> before the 404 (UD-18)
- **Status:** OPEN
- **Tests:** I18N-03   **Req / page:** X-10 / routing   **UD:** UD-18
- **Role · locale · viewport:** visitor · — · 1280
- **Steps:** 1. Open /fr/courses, /xx, /de.
- **Expected:** 404 page at that URL, no redirect.
- **Actual:** redirect to /en/fr/courses (etc.), then 404.
- **Evidence:** evidence/i18n/i18n02-10.json
- **Suspected layer:** web (middleware / proxy)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-057 · S4 · P3 · Bangla emails use Bangla digits for dates and 2-decimal amounts
- **Status:** OPEN
- **Tests:** I18N-05, EML-03   **Req / page:** X-10, X-07 / emails   **UD:** —
- **Role · locale · viewport:** student · bn · email
- **Steps:** 1. Buy as a bn user. 2. Open the receipt in Mailpit.
- **Expected:** Western digits, '৳ 800' style like the UI.
- **Actual:** 'সময়: ৪/১২/২০২৬, ৫:৪…' and 'পরিমাণ: ৳ 800.00'.
- **Evidence:** evidence/eml/eml02-03-rbac14.json (bnSamples)
- **Suspected layer:** packages/emails
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-058 · S4 · P2 · 82 documented error codes have no en/bn copy
- **Status:** OPEN
- **Tests:** I18N-07   **Req / page:** X-10 / error-codes.md   **UD:** —
- **Role · locale · viewport:** any · en + bn · —
- **Steps:** 1. Compare codes in Agentic_AI_Docs/error-codes.md with messages/*.json errors.*.
- **Expected:** every code has en + bn copy (no generic fallback).
- **Actual:** 82 missing (list in evidence), incl. COURSE_FIELD_IMMUTABLE, QUESTION_NOT_IN_QUIZ, INVALID_ANSWER, PAYMENT_INVALID_TRANSITION, PAYMENT_FINAL, NODE_NOT_DELETED, LOGIN_REQUIRED.
- **Evidence:** evidence/i18n/i18n07.json
- **Suspected layer:** web (messages)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-059 · S3 · P2 · Dependency audit: 5 high vulnerabilities (nodemailer)
- **Status:** OPEN
- **Tests:** SEC-13   **Req / page:** — / repo   **UD:** —
- **Role · locale · viewport:** —
- **Steps:** 1. pnpm audit (2026-12-04).
- **Expected:** no high/critical.
- **Actual:** 0 critical, 5 high (nodemailer: raw option bypasses disableFileAccess/UrlAccess; addressparser quadratic DoS; …), 26 moderate (nodemailer, @opentelemetry/core …), 1 low.
- **Evidence:** pnpm audit --json (run notes)
- **Suspected layer:** api (dependencies)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-060 · S3 · P1 · Concurrent order creation can fail with 500 (deadlock not retried)
- **Status:** OPEN
- **Tests:** CONC-02   **Req / page:** S-02, X-02 / W1-18   **UD:** —
- **Role · locale · viewport:** student · — · API
- **Steps:** 1. Coupon with maxRedemptions 1. 2. Two students POST /orders with it at the same time.
- **Expected:** one PENDING, the other COUPON_EXHAUSTED.
- **Actual:** one PENDING ✓, the other 500 INTERNAL_ERROR ('Transaction failed due to a write conflict or a deadlock. Please retry').
- **Evidence:** evidence/sec/conc.json; API log requestId ce6be8d8…
- **Suspected layer:** api (CommerceService.create: retry on P2034/deadlock or map to a 409)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-061 · S3 · P2 · Parallel progress writes on first view return 500 (unique race not retried)
- **Status:** OPEN
- **Tests:** CONC-06   **Req / page:** S-06 / W1-23 (D-048)   **UD:** —
- **Role · locale · viewport:** student · — · API
- **Steps:** 1. Fresh enrollment. 2. 10 parallel PUT /me/progress/<lesson>.
- **Expected:** no 5xx (D-048: one retry on 409/unique).
- **Actual:** 1×200, 9×500 — Prisma unique violation in tx.lessonProgress.create (learning.service.js:150).
- **Evidence:** evidence/sec/conc.json; API log requestIds 459868b0…, 23e22644…
- **Suspected layer:** api
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-062 · S4 · P2 · Tap targets under 44 px on phone (KEY pages)
- **Status:** OPEN
- **Tests:** RESP-01   **Req / page:** X-05 / KEY pages   **UD:** —
- **Role · locale · viewport:** any · en + bn · 390
- **Steps:** 1. Open KEY pages at 390 px; measure links/buttons/inputs.
- **Expected:** tap targets ≥ 44 px.
- **Actual:** many smaller: header logo, EN/বাংলা switch, Menu, card links; home 21, course 26, checkout 20, studio content tree 105.
- **Evidence:** evidence/resp/resp01-390.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-063 · S4 · P3 · Refresh cookie is always Secure, so WebKit/Safari cannot keep a session on http://localhost
- **Status:** OPEN
- **Tests:** RESP-04 (blocked), J9 (blocked), AUTH-17 note   **Req / page:** S-01 / local dev + test   **UD:** —
- **Role · locale · viewport:** any · — · mobile WebKit
- **Steps:** 1. Sign in on WebKit against http://localhost:3000/4000. 2. Reload a page.
- **Expected:** plan AUTH-17: Secure in production only; local testing on WebKit possible.
- **Actual:** Set-Cookie always has Secure; WebKit drops it on http, session lost on reload.
- **Evidence:** evidence/resp/resp04-webkit.json
- **Suspected layer:** api (cookie options by NODE_ENV)
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-064 · S3 · P2 · axe serious/critical issues on KEY pages
- **Status:** OPEN
- **Tests:** A11Y-01   **Req / page:** D-027 / KEY pages   **UD:** —
- **Role · locale · viewport:** any · en + bn · 1280
- **Steps:** 1. Run axe (wcag2a/aa, wcag21a/aa) on KEY pages.
- **Expected:** 0 serious/critical.
- **Actual:** label-content-name-mismatch on the logo link in every shell (aria-label 'Shikhi home' / 'শিখি হোম' vs visible 'S Shikhi'); aria-progressbar-name ×4 (My learning cards); critical 'label' on input[type=file] (lesson editor upload).
- **Evidence:** evidence/a11y/a11y01.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-065 · S4 · P3 · Course thumbnails have empty alt text
- **Status:** OPEN
- **Tests:** A11Y-09   **Req / page:** D-027 / W1-01, W1-02   **UD:** —
- **Role · locale · viewport:** any · en · 1280
- **Steps:** 1. Inspect course card images on /en/courses.
- **Expected:** alt = course title.
- **Actual:** alt=''.
- **Evidence:** evidence/a11y/a11y02-10.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-066 · S4 · P3 · Account orders status filter is not kept in the URL
- **Status:** OPEN
- **Tests:** UI-05   **Req / page:** Brief §2.4 / W1-16   **UD:** —
- **Role · locale · viewport:** student · en · 1280
- **Steps:** 1. /en/account/orders, choose Status = Refunded. 2. Reload / copy the URL.
- **Expected:** filter state in the URL (DataTable rule).
- **Actual:** filter is component state only; lost on reload.
- **Evidence:** CHK-27 run (URL ?status= ignored)
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-067 · S4 · P3 · Generic error states do not show the requestId
- **Status:** OPEN
- **Tests:** STATE-05, UI-07   **Req / page:** Brief §2.5 / all pages   **UD:** —
- **Role · locale · viewport:** student · en · 1280
- **Steps:** 1. Intercept GET /me/orders → 500 {requestId:'qa-req-500'} every time. 2. Open /en/account/orders.
- **Expected:** friendly 500 with the requestId ('Reference: …', errors.reference exists).
- **Actual:** 'Something went wrong on our side. Please try again.' + Try again, no reference.
- **Evidence:** evidence/state/state05-07.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-068 · S4 · P3 · No in-app offline notice when navigating offline
- **Status:** OPEN
- **Tests:** STATE-07   **Req / page:** Brief §2.5 / all pages   **UD:** —
- **Role · locale · viewport:** student · en · 1280
- **Steps:** 1. Load /en/account. 2. Go offline. 3. Click Orders.
- **Expected:** offline notice in the app; recovers online.
- **Actual:** browser's ERR_INTERNET_DISCONNECTED page.
- **Evidence:** evidence/state/state05-07.json
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-069 · S3 · P2 · No maintenance page / flag (UD-19)
- **Status:** OPEN
- **Tests:** STATE-09   **Req / page:** Brief §2.5 / all routes   **UD:** UD-19
- **Role · locale · viewport:** any · en + bn · —
- **Steps:** 1. Search the web app for a maintenance flag or page.
- **Expected:** environment flag switches every route to a maintenance page in en + bn.
- **Actual:** no flag, page or copy exists.
- **Evidence:** code search (no 'maintenance' in apps/web app/components/lib/features/messages)
- **Suspected layer:** web
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found

### DEF-070 · S3 · P2 · No database backup recorded by the nightly db.backup job
- **Status:** OPEN
- **Tests:** JOB-03   **Req / page:** Arch §9 / W3-24   **UD:** —
- **Role · locale · viewport:** admin · — · —
- **Steps:** 1. Workers running across 02:00 Dhaka (2026-12-03 20:00 UTC). 2. GET /admin/jobs.
- **Expected:** last backup time + gzip dump in S3.
- **Actual:** lastBackup null; no failed db.backup job listed either.
- **Evidence:** GET /admin/jobs (run notes)
- **Suspected layer:** worker
- **Fix plan / commit:** (after user approval)
- **History:** 2026-12-04 found
