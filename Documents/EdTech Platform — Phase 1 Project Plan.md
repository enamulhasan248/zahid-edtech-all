# EdTech Platform — Phase 1 Project Plan

Nov 1, 2026&#32;

Phase 1 goes live on Nov 30, 2026: four weeks from today, in seven overlapping phases built on the database design and system architecture already agreed.

## 1. Plan at a glance

The deadline leaves 21 working days (Sunday–Thursday weeks, 1–30 November 2026), so the phases in the spec run in parallel, not one after another. All 39 must-have (M) items are planned; the 17 should-have (S) items are scheduled too, but they sit above a cut line and drop first if a gate slips.

| Item | Plan |
| --- | --- |
| Start | Sun 1 Nov 2026 (kickoff) |
| Feature complete | Thu 19 Nov |
| Code freeze | Tue 24 Nov |
| Go-live | Sun 29 Nov |
| Delivery and handover | Mon 30 Nov |
| Working days | 21 (Fri–Sat off; 29–30 Nov worked for launch) |
| Team assumed | 2 full-stack engineers (E1, E2) and the project owner; no separate QA or designer |
| Builds on | Database design (41 tables, triggers, audit and transaction logs) and system architecture (NestJS API + worker, Next.js, MySQL on RDS, S3, Mumbai region, single EC2) |

### Scope cut line

If a gate (section 6) is missed by more than one day, drop these in order until the plan fits; each is safe to ship after launch because the database already supports it.

1. Analytics #7–#12 (completion by chapter, quiz pass rate, weekly actives, repeat purchase, teacher activity, search terms): events are still collected from day one, only the dashboards wait.
2. Analytics #5 cost per acquisition and the ad-spend screen.
3. CA-04 change-history screen (the audit log still records everything).
4. A-08 revenue-share and payout screens (shares can be set by a seeded admin script; earnings are recorded automatically).
5. T-09 teacher enrollment and completion view.
6. V-04 / T-08 free-preview lessons.

Never cut: anything in X-01 to X-04, X-09, X-10, the M items, or the audit and transaction logs.

**Capacity check.** Two engineers have about 42 engineer-days in November for 56 requirement items, setup, testing and launch. That is tight. The plan keeps the should-have items in November, but it only holds if three things happen: every task is cut to its simplest working version, the project owner does the checklist testing and UAT, and the week-1 decisions in section 8 land on time. Gate G3 (19 Nov) is the real check: if the must-have items aren't demoable by then, the cut line applies from item 1.

## 2. Timeline

Seven overlapping phases and five gates fit inside November; feature work ends on 19 November, leaving ten days for testing, UAT and launch.

&#91;embedded content: phase 1 timeline · 7 phases, 5 gates, 1–30 Nov 2026\]

Phases follow the order in the spec (section 5.1), but each starts as soon as its inputs exist: the builder starts once auth and the database are up, payments start once courses can be published.

## 3. Work breakdown

Work is split by feature, not by layer: each engineer builds the API, the screens and the tests for their own features, so neither waits on the other. A task is done when its tests pass on staging, the other engineer has reviewed it, and its strings exist in English and Bangla.

Owners: **E1** engineer 1 (lead: infrastructure, auth, money, admin), **E2** engineer 2 (content, learning, public pages, analytics), **PO** project owner.

### Phase 0 — Kickoff and setup (1–3 Nov)

| Task | Owner | Dates | Covers |
| --- | --- | --- | --- |
| Kickoff: confirm scope, cut line, rituals | PO, E1, E2 | 1 Nov | — |
| Decide open items: video host, email provider, domain (section 8) | PO, E1 | 1–3 Nov | Stack |
| Monorepo: pnpm + Turborepo, `apps/web`, `apps/api`, `packages/db`, `shared`, `emails`, lint, tsconfig | E1 | 1–2 Nov | Stack |
| Apply database migrations (init, rules, audit triggers); run the 101-test DB suite in CI | E1 | 1–2 Nov | Data model |
| CI pipeline (lint, types, unit, API, DB suites) | E1 | 2–3 Nov | Testing |
| AWS: IAM, VPC, RDS staging + prod, S3 buckets, SES domain, SSM secrets, ECR; staging EC2 + Caddy + deploy pipeline | E1 | 1–3 Nov | X-09 |
| Next.js shell: App Router, next-intl (en / bn), Tailwind, shadcn/ui on Radix, layout, language switcher, Noto Sans Bengali | E2 | 1–3 Nov | X-05, X-10 |
| Screen list and rough wireframes (no separate designer: shadcn/ui blocks as the visual base) | E2, PO | 1–3 Nov | X-05 |
| Test checklist from the requirements (one line per requirement) | PO | 1–4 Nov | Quality |

### Phase 1 — Foundation: auth, roles, users (2–8 Nov)

| Task | Owner | Dates | Covers |
| --- | --- | --- | --- |
| `withAudit()` transaction helper, error filter, request id, rate limiting | E1 | 2–3 Nov | X-04, X-08 |
| Auth API: register, verify email, login, refresh rotation, logout, forgot / reset, lockout, `auth_events` | E1 | 3–5 Nov | V-05, S-01 |
| Guards: `RolesGuard`, `CourseRoleGuard`, ownership checks | E1 | 4–5 Nov | X-04 |
| Auth screens: register, login, verify, reset, first-login password change; profile edit | E1 | 5–8 Nov | V-05, S-01, T-01 |
| Admin creates teacher with temporary password (API + screen) | E1 | 8 Nov | A-01, T-01 |
| Email channel interface, SES adapter, outbox relay, worker process; templates en + bn (verify, reset, teacher welcome) | E1 | 5–8 Nov | X-07, X-11 |
| Attribution: `anon_id` cookie, UTM / click-id touch, link at signup; page\_view / page\_leave beacons | E2 | 3–4 Nov | X-06, #1, #2 |

### Phase 2 — Course builder (4–12 Nov)

| Task | Owner | Dates | Covers |
| --- | --- | --- | --- |
| Courses: create, edit, price, slug, thumbnail; add / remove teachers; delete / unpublish (API + studio screens) | E2 | 4–6 Nov | T-02, CA-01, CA-02 |
| Content tree API: CRUD, fractional sort keys, move, drafts, publish (`sp_publish_lesson`), soft delete | E2 | 5–9 Nov | T-03, T-06, T-07 |
| Studio tree UI with drag and drop, Tiptap editor, autosave, optimistic locking, publish buttons | E2 | 6–11 Nov | T-03, T-06 |
| Media: presigned S3 uploads, video provider adapter + webhook, upload UI with progress, cleanup job | E2 | 9–12 Nov | T-04 |
| Quiz builder (API + editor), validation at publish; free-preview toggle | E1 | 9–12 Nov | T-05, T-08 |

### Phase 3 — Student experience (9–17 Nov)

| Task | Owner | Dates | Covers |
| --- | --- | --- | --- |
| Public catalog, course page, outline, search (API + SSR / ISR pages, revalidate on publish), `search_logs` | E2 | 12–15 Nov | V-01, V-02, V-03, #12 |
| Free preview lessons for visitors | E2 | 15 Nov | V-04 |
| Media access endpoint (`fn_can_access_node`, signed URLs, access log) | E2 | 12 Nov | S-03, X-03 |
| Lesson player: text, PDF, video, image, attachments | E2 | 15–17 Nov | S-03, S-04 |
| Progress: mark complete, progress bar, resume, beacons | E2 | 16–17 Nov | S-06 |
| Quiz taking: attempts, grading, score, past attempts | E1 | 15–16 Nov | S-05 |
| Responsive pass on all student screens (phone, tablet, desktop) | E2 | 17 Nov | X-05 |

### Phase 4 — Payments, orders, coupons (10–19 Nov)

| Task | Owner | Dates | Covers |
| --- | --- | --- | --- |
| Orders and coupons API (price check, coupon check, idempotency) | E1 | 10–11 Nov | S-02, CA-03 |
| SSLCommerz adapter: session, IPN, success / fail / cancel, validation API, raw event store | E1 | 11–12 Nov, 15 Nov | X-01, X-02 |
| Reconciliation, order expiry and payment-retry jobs; receipt email from the outbox | E1 | 16–17 Nov | X-01, X-07 |
| Checkout UI (coupon, summary, redirect, result), order history and payment status | E1 | 17–18 Nov | S-02, S-07 |
| Coupon screens for the course admin | E1 | 18 Nov | CA-03 |
| Sandbox payment scenarios: success, fail, cancel, late IPN, duplicate, 100 % coupon | E2 tests, E1 fixes | 18–19 Nov | X-01, X-02 |

### Phase 5 — Admin panel and analytics (15–22 Nov)

| Task | Owner | Dates | Covers |
| --- | --- | --- | --- |
| Admin users: list, view, suspend, reactivate, reset password | E1 | 19 Nov | A-01, A-02 |
| Course control: reassign course admin, unpublish any course, restore deleted content | E2 | 18 Nov | A-03, T-07 |
| Manual grant / revoke of access | E2 | 18 Nov | A-04 |
| Orders, payments, failed payments, review queue | E1 | 19 Nov | A-05 |
| Refunds (gateway + manual) and admin coupons | E1 | 22 Nov | A-06 |
| Revenue shares, earnings, payouts | E1 | 22 Nov | A-08 |
| Daily rollup jobs + dashboard: metrics #1–#4, #6 | E2 | 19–22 Nov | A-07, 3.6 (M) |
| Course change history (audit log view); teacher enrollment and completion view | E2 | 22 Nov | CA-04, X-08, T-09 |
| Ad-spend entry + metrics #5, #7–#12 | E2 | 22 Nov | 3.6 (S) |

### Phase 6 — Testing, security, UAT, launch (19–30 Nov)

| Task | Owner | Dates | Covers |
| --- | --- | --- | --- |
| Cross-testing: each engineer tests the other's features on staging, en / bn, phone + desktop | E1, E2 | 19–24 Nov | All |
| Playwright smoke suite for the three key journeys (student, teacher, admin refund) | E2 | 22–23 Nov | All |
| Security review: permission matrix, OWASP ZAP scan, headers, secrets, rate limits | E1 | 23–24 Nov | X-04, X-09 |
| Bug fixing | E1, E2 | 19–26 Nov | — |
| Code freeze | E1 | 24 Nov | — |
| UAT with project owner and one pilot teacher; content load of launch courses | PO | 24–26 Nov | All |
| Production setup: live SSLCommerz credentials, DNS, TLS, SES production, backups, alarms; restore drill | E1 | 22–25 Nov | X-01, X-09 |
| Go / no-go meeting | PO, E1, E2 | 26 Nov | — |
| Deploy to production, smoke test, live payment of a small real order then refund | E1, E2 | 29 Nov | X-01 |
| Hypercare, handover pack, delivery sign-off | E1, E2, PO | 29–30 Nov | — |

## 4. Requirements coverage

Every requirement in the v1.1 documentation has a phase, a finishing week and a test; nothing is unplanned. Weeks: **W1** 1–5 Nov, **W2** 8–12, **W3** 15–19, **W4** 22–26, **W5** 29–30.

| ID | Requirement | Pri | Phase | Done by |
| --- | --- | --- | --- | --- |
| V-01 | Catalog with title, teacher, price, language | M | 3 | W2 |
| V-02 | Free course overview | M | 3 | W2 |
| V-03 | Full outline titles | M | 3 | W2 |
| V-04 | Open free-preview lessons | S | 3 | W2 |
| V-05 | Register and log in with email verification | M | 1 | W1 |
| S-01 | Log in, reset password, edit profile | M | 1 | W2 |
| S-02 | Buy through SSLCommerz in BDT, apply coupon | M | 4 | W3 |
| S-03 | Access all content of a purchased course | M | 3 | W3 |
| S-04 | View text, PDF, video, images | M | 3 | W3 |
| S-05 | Flash quizzes, score, past attempts | M | 3 | W3 |
| S-06 | Mark complete, progress bar, resume | M | 3 | W3 |
| S-07 | Order history and payment status | M | 4 | W3 |
| T-01 | Admin-created account, change temp password | M | 1 | W2 |
| T-02 | Create course: title, overview, thumbnail | M | 2 | W2 |
| T-03 | Chapters, sections, sub-sections, content; drag and drop | M | 2 | W2 |
| T-04 | Text, PDF, video, image, other files | M | 2 | W2 |
| T-05 | Flash quiz at end of chapter / section / sub-section | M | 2 | W2 |
| T-06 | Drafts; publish, update, delete without approval | M | 2 | W2 |
| T-07 | Soft delete; admin restores | M | 2 + 5 | W3 |
| T-08 | Mark lessons as free preview | S | 2 | W2 |
| T-09 | Enrollments and completion for own courses | S | 5 | W4 |
| CA-01 | Add and remove teachers on the course | M | 2 | W2 |
| CA-02 | Delete or unpublish the whole course | M | 2 | W2 |
| CA-03 | Set price, create coupons | S | 2 + 4 | W3 |
| CA-04 | View change history | S | 5 | W4 |
| A-01 | Create teacher accounts | M | 1 | W2 |
| A-02 | View, suspend, reactivate, reset password, control access | M | 5 | W3 |
| A-03 | Reassign course admin, unpublish any course, restore content | M | 5 | W3 |
| A-04 | Grant or revoke access manually | S | 5 | W3 |
| A-05 | Orders, payment status, failed payments | M | 5 | W3 |
| A-06 | Manage coupons, record refunds | S | 5 | W4 |
| A-07 | Analytics dashboard | M | 5 | W4 |
| A-08 | Teacher revenue share per course | S | 5 | W4 |
| X-01 | SSLCommerz session, redirect, IPN, validation; store every attempt | M | 4 | W3 |
| X-02 | Enrollment only after server-side confirmation | M | 4 | W3 (DB rule from W1) |
| X-03 | Signed, expiring URLs; access check per file | M | 3 | W2 |
| X-04 | Server-side RBAC incl. course roles | M | 1 | W1, verified W4 |
| X-05 | Responsive on phone, tablet, desktop | M | 3 + 6 | W3, verified W4 |
| X-06 | UTM at first visit, source at signup | M | 1 | W2 |
| X-07 | Verification, reset, receipt emails | M | 1 + 4 | W3 |
| X-08 | Audit log of course changes | S | 0 (DB) + 5 | W1, screen W4 |
| X-09 | HTTPS everywhere, daily backups | M | 0 + 6 | W1, drill W4 |
| X-10 | English and Bangla UI, emails, pages; utf8mb4; Bangla font | M | 0–6 | Every task |
| X-11 | Channel interface for messages | S | 1 | W2 |

**Analytics (section 3.6):**

| # | Metric | Pri | Data collected from | Dashboard by |
| --- | --- | --- | --- | --- |
| 1 | Visits and signups by source | M | W2 | W4 |
| 2 | Time on each course page | M | W2 | W4 |
| 3 | Funnel per course | M | W3 | W4 |
| 4 | Revenue per course, day, source | M | W3 | W4 |
| 5 | Cost per acquisition | S | W4 | W4 |
| 6 | Payment failure, abandoned checkout | M | W3 | W4 |
| 7 | Completion and drop-off by chapter | S | W3 | W4 |
| 8 | Quiz pass rate, most failed questions | S | W3 | W4 |
| 9 | Weekly active students | S | W3 | W4 |
| 10 | Repeat purchase rate | S | W3 | W4 |
| 11 | Teacher activity | S | W1 (audit log) | W4 |
| 12 | Search terms | S | W2 | W4 |

The system-design items (database rules, audit and transaction logs, outbox, backups, monitoring) are tasks in section 3 and gates in section 6.

## 5. Team, roles and ways of working

Two full-stack engineers split the product by feature, review each other's work and test each other's features; the project owner covers decisions, accounts, content and acceptance testing.

| Person | Owns end to end (API, screens, tests) | Also |
| --- | --- | --- |
| Engineer 1 (E1), lead | Repo, CI, AWS and deployments; database migrations; auth and users; quizzes; orders, coupons, SSLCommerz, refunds, payouts; admin users and orders screens; security review | Final say on architecture; release manager; on call at launch |
| Engineer 2 (E2) | Next.js shell and i18n; attribution and events; courses, content tree, studio builder, media; catalog, player, progress; admin course control; analytics rollups and dashboard; audit history view | Playwright smoke suite; visual consistency (in place of a designer) |
| Project owner (PO) | Scope and decisions; SSLCommerz, AWS, domain, email accounts; brand assets and legal pages; launch content; checklist testing and UAT sign-off | Platform admin at launch |

### Rhythm

- **Daily:** 10-minute check-in at 10:00 (Asia/Dhaka): done, next, blocked.
- **Sprints:** W1 1–5 Nov, W2 8–12, W3 15–19, W4 22–26; plan on Sunday morning, demo to the PO on staging every Thursday afternoon.
- **Board:** one GitHub Project (To do → In progress → Review → On staging → Done); every card carries its requirement ID.
- **Reviews:** every pull request is reviewed by the other engineer within half a day; small PRs, squash-merge to `main`; `main` deploys to staging automatically.
- **Definition of done:** reviewed; unit / API tests added; works on phone and desktop; strings in `en.json` and `bn.json`; writes go through `withAudit()`; on staging; PO has ticked its checklist line.
- **Bus factor:** payments (E1) and the content tree (E2) each get a 30-minute walkthrough to the other engineer before G3, so either can fix both during launch.
- **Decisions:** one-line entries in `docs/decisions.md` with date and owner.

## 6. Milestones and acceptance gates

Five gates, each checked at the Thursday demo or its own meeting; a gate missed by more than one day triggers the scope cut line in section 1.

| Gate | Date | Passes when | Signed off by |
| --- | --- | --- | --- |
| G1 Foundation ready | Tue 3 Nov | Repo and CI green; migrations applied on staging; 101 DB tests pass on MySQL 8.4; staging reachable over HTTPS; open decisions in section 8 made | E1, PO |
| G2 Builder demo | Thu 12 Nov | A teacher account (created by admin) logs in, changes its password, builds a course with all content types and a quiz, publishes it; it appears in the public catalog in both languages | PO |
| G3 Feature complete | Thu 19 Nov | A student signs up from a UTM link, verifies email, buys with a coupon in the SSLCommerz sandbox, learns, takes a quiz, sees progress and the order; admin sees the order and the payment; every M item demoable | PO |
| G4 Code freeze | Tue 24 Nov | No open critical or high bugs; security review done; admin panel and dashboard complete; production environment built | E1, E2 |
| G5 Go-live | Sun 29 Nov | UAT signed off; go / no-go passed on 26 Nov; live payment test succeeded and refunded; backups and alarms verified | PO |
| Delivery | Mon 30 Nov | Handover pack delivered (section 9); first day of production reviewed | PO |

## 7. Quality plan

Testing runs from day one, not only in phase 6: the database suite and API tests gate every merge, and the other engineer and the project owner test each feature on staging the week it lands.

| Level | What | When | Exit criterion |
| --- | --- | --- | --- |
| Database rules | 101 edge-case tests (triggers, CHECKs, coupon race) on MySQL 8.4 | Every pull request, from W1 | All pass |
| Unit | Services, guards, price display, error mapping (Jest) | Every pull request | All pass |
| API | Each endpoint: happy path, validation, permission matrix role × route (Supertest on MySQL + Redis) | Every pull request, from W1 | All pass |
| Payments | SSLCommerz sandbox: success, fail, cancel, late IPN, duplicate IPN, two tabs, expired order, 100 % coupon, risky payment, partial and full refund | W3 | All scenarios match the expected order, enrollment and ledger state |
| End to end | Playwright, Chromium + mobile WebKit, en and bn: student journey, teacher journey, admin refund | Nightly from W3 | Green two nights running before G4 |
| Responsive and language | Every screen at 375 px, 768 px, 1280 px; every screen in Bangla | Per feature, full pass W4 | No layout breaks, no missing strings |
| Security | Permission matrix review, OWASP ZAP baseline, header and cookie check, secret scan, `pnpm audit` | 22–24 Nov | No high findings open |
| Performance smoke | 50 concurrent users on catalog, player and checkout (k6) | 23 Nov | p95 page under 1.5 s, API under 300 ms |
| Backup restore | Restore last night's dump and a point-in-time copy to a scratch DB | 25 Nov | Restored, row counts match |
| UAT | Project owner + one pilot teacher run the scripted journeys with real launch content | 24–26 Nov | Written sign-off |

**Bug severity:** critical (data loss, money, access, security) is fixed the same day; high (a requirement fails) before G4; medium and low are triaged, and may ship after launch with a ticket.

## 8. External dependencies and decisions

Twelve things outside the code can stop the launch; most need the project owner in week 1, because account approvals take days the plan doesn't have later.

| Item | Needed for | Owner | Due | Status |
| --- | --- | --- | --- | --- |
| Video host: Bunny Stream or Cloudflare Stream | Media module, player | PO, E1 | 3 Nov | Not started |
| Email provider: Amazon SES or Resend | Email channel | PO, E1 | 3 Nov | Not started |
| Domain name and DNS access | TLS, SES, IPN URL | PO | 3 Nov | Not started |
| AWS account with billing, Mumbai region | All infrastructure | PO | 2 Nov | Not started |
| SSLCommerz sandbox store id and password | Payment development | PO | 4 Nov | Not started |
| SSLCommerz live store application (business documents) | Go-live payments | PO | Apply 4 Nov, live credentials by 22 Nov | Not started |
| SES production access (out of sandbox), DKIM / SPF | Emails to real students | E1 | Request 5 Nov | Not started |
| Brand assets: logo, colours, platform name in en and bn | Design, emails | PO, E2 | 3 Nov | Not started |
| Legal pages: terms, privacy, refund policy (7 days) in en and bn | Checkout, SSLCommerz approval | PO | 15 Nov | Not started |
| Launch courses (up to 5) with teachers and content | UAT, go-live | PO, teachers | Content ready 24 Nov | Not started |
| Teacher revenue-share rates per course | A-08, earnings from first sale | PO | 19 Nov | Not started |
| Sentry and uptime-check accounts | Monitoring | E1 | 10 Nov | Not started |

The three open questions in the system architecture doc (hosting size, region, email) are folded in here; region and hosting are already settled (Mumbai, one EC2 server).

## 9. Launch and delivery

Go-live is Sunday 29 November, with go / no-go on Thursday 26 November and the handover pack delivered on Monday 30 November.

### Before go / no-go (by 26 Nov)

- [ ] Production RDS with the right parameter group (`time_zone +00:00`, `log_bin_trust_function_creators 1`), deletion protection, 14-day PITR
- [ ] All migrations applied with the migrator user; app runs as the restricted app user
- [ ] Daily dump job running; restore drill passed (25 Nov)
- [ ] DNS, HTTPS certificate, HSTS, security headers checked
- [ ] SSLCommerz live credentials in SSM; IPN URL registered in the merchant panel
- [ ] SES out of sandbox; DKIM / SPF pass; bounce handling tested
- [ ] Video host keys, signed playback, webhook URL set for production
- [ ] Sentry, uptime checks, CloudWatch alarms and business alarms firing to the team channel
- [ ] First platform admin account created; seed settings reviewed (refund window, order expiry)
- [ ] Launch courses loaded, published, priced; revenue shares entered
- [ ] Legal pages live in both languages
- [ ] UAT sign-off and no open critical / high bugs

### Go-live day (29 Nov)

1. 10:00 deploy the release tag to production; run migrations; check `/readyz`.
2. Smoke test: sign up, verify email, browse, preview, play a video, admin login.
3. Live payment: buy the cheapest course for real (at least 10 BDT), confirm enrollment, receipt email and ledger rows, then refund it through the admin panel.
4. Open the site; announce to teachers; start ad campaigns with UTM links.
5. Watch dashboards and Sentry through the day; both engineers on call.

### Delivery pack (30 Nov)

- [ ] Source repository with README, architecture and database docs
- [ ] Runbook: deploy, roll back, restore a backup, rotate secrets, re-run reconciliation
- [ ] Admin guide (en / bn): users, teachers, courses, orders, refunds, payouts, analytics
- [ ] Teacher guide (en / bn): building, uploading, publishing, coupons
- [ ] Account and credential inventory (AWS, SSLCommerz, video host, email, Sentry, domain) handed to the project owner
- [ ] Known issues and post-launch backlog, including anything cut at the scope line
- [ ] Delivery sign-off by the project owner

## 10. Risks and responses

The biggest risk is capacity: two engineers, four weeks, the whole scope. Next come approvals the team doesn't control (SSLCommerz live store, SES production access).

| Risk | Likelihood | Impact | Response | Owner |
| --- | --- | --- | --- | --- |
| Scope does not fit two engineers in 21 working days | High | High | Feature split with no hand-offs; simplest working version of each task; weekly gates; cut line (section 1) applied at the first slip past G3 | PO, E1 |
| One engineer is sick or unavailable for several days | Medium | Critical | Walkthroughs of payments and the content tree before G3; small reviewed PRs, so either can carry on; cut line applies at once | E1, E2 |
| Too little independent testing (no QA) | High | High | Cross-testing between engineers; PO checklist per requirement; DB suite and Playwright smoke suite in CI | PO, E2 |
| SSLCommerz live credentials arrive late | Medium | Critical | Apply on 4 Nov; legal pages by 15 Nov; if not live by 26 Nov, launch with free previews and open sales the day credentials arrive | PO |
| SES stays in sandbox | Low | High | Request on 5 Nov; Resend as fallback behind the same channel interface | E1 |
| Video host decision slips | Medium | Medium | `VideoProvider` port lets work start with a stub; decide by 3 Nov | E1, PO |
| Database triggers behave differently on RDS than in tests | Low | High | DB suite runs against RDS staging in W1 (G1); parameter group checked | E1 |
| Bangla text or layout bugs found late | Medium | Medium | Every task done in both languages; PO checks Bangla at each Thursday demo | E2, PO |
| Launch content not ready | Medium | High | Teachers onboarded on staging from 13 Nov; content deadline 24 Nov | PO |
| Video piracy through shared links | Medium | Medium | Signed, expiring URLs; access log and account-sharing view; DRM later | E2 |
| Lost payment callbacks or mismatched orders | Medium | Critical | IPN + validation API + reconciliation job every 5 min; DB rules for duplicates and late money | E1 |
| Teachers delete content paid students use | Low | Medium | Soft delete, audit log, admin restore; only the course admin removes a course | E2 |
| Unknown video volume | Medium | Medium | Upload size limits, encoding guidance for teachers, provider usage alarm | E2 |
