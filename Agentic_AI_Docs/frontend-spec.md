# Frontend page inventory — full: Brief §3–5
Routes under `/[locale]`. Roles: V visitor, S student, T teacher, CA course admin, A platform admin (higher role sees lower views, Brief §2.6).
**Every page** has the base states (Brief §2.5): loading skeleton, empty, error + retry, 404 (incl. no-permission), 500, session expired, offline; lists add filtered-to-zero. "States" below = page-specific extras only. NEW = build on mocks (D-015); no DB/API support yet. K = KEY page (3 breakpoints, both languages).

## Shells & kit (Brief §2.1, §2.4)
Shells: Public (header: logo, Courses, Teachers NEW, search, EN/বাংলা, Log in/Sign up or avatar menu; footer), Learning (top bar, outline sidebar, prev/next), Account (public header + tabs My learning/Orders/Profile), Studio (left nav, course switcher, role badge), Admin (nav groups People/Courses/Money/Analytics/System, global search, alerts).
Kit: course card, price block, outline tree, progress bar, status badges, data table, confirm dialog (+reason), message system (field/toast/banner, error-code copy), stale-edit dialog, upload widget, media players, email-verify banner, avatar menu (3 variants), preview banner.

## Iteration 1 — Public + learning
| ID | Route | Roles | Key sections | Data | States |
|---|---|---|---|---|---|
| W1-01 K | `/` | V S | Hero+search, all course cards, how-it-works, trust row, FAQ, signup banner; reviews/teachers strip NEW | courses (published) | continue-learning bar (S); no courses yet |
| W1-02 K | `/courses` | V S | Filters on the left: search, subject, price, mentor, includes, topics (several at once, with counts); sort (newest, price up/down, students), chips, count, cards | courses | sheet on phone; owned → Continue; no courses → no panel |
| W1-03 | `/search?q=` | V S | Query box, count, cards | search results (logged) | zero results + full catalog |
| W1-04 K | `/courses/[slug]` | V S T A | Breadcrumb, title, lang badge, price block, includes-counts, overview, outline accordion (lock/play), teachers, refund note, FAQ; sticky buy bar | course, outline, teachers, my enrollment | visitor/student/enrolled/preview-mode variants; unpublished → "no longer on sale" (owners) or 404 |
| W1-05 | `/courses/[slug]/preview/[nodeId]` | V S | Player layout, preview banner + Buy | node (free), signed media URL | paywall dialog; link expired |
| W1-06 NEW | `/teachers` | V S | Teacher grid, search | teachers | — |
| W1-07 NEW | `/teachers/[id]` | V S | Photo, name, headline, bio, courses | teacher, courses | — |
| W1-08 K | `/register` | V | Name, email, password+meter, consent, language | — (sends anon_id) | email taken; field errors |
| W1-09 | `/verify` | V S | Sent-to email, resend countdown, change email | user email | — |
| W1-10 | `/verify?token=` | V S | Result | token check | success / expired / already / locked |
| W1-11 K | `/login` | V | Email, password, forgot, signup; returnTo | — | wrong creds; locked countdown; suspended → W1-14 |
| W1-12 | `/forgot` | V | Email, neutral confirmation | — | — |
| W1-13 | `/reset?token=` | V | New+confirm password, meter | token | expired/used link |
| W1-14 | (after login) | S T | Suspended message, support email, Log out | — | — |
| W1-15 | `/account/profile` | S | Name, email (re-verify warning), language, change password | me | — |
| W1-16 | `/account/orders` | S | Order list: no., date, course, amount, order + payment badges; filter | my orders | empty; pending → Resume payment |
| W1-17 | `/account/orders/[id]` | S | Totals, coupon, payment attempts, refunds, Go to course; print NEW | order + payments + refunds | — |
| W1-18 K | `/checkout/[slug]` | S | Summary, coupon apply/remove, total BDT, payment method, consent, Pay / Enroll free | course, coupon check, order | unverified; enrolled; own course; price changed; not on sale; pending exists; coupon errors; total 1–9; attempts exhausted |
| W1-18b | `/checkout/bkash?order=` | S | bKash number + copy, QR code, amount, instructions; form: number paid from, transaction ID (D-059) | order, payment methods | method off; ID already used; under review; order expired |
| W1-19 | transient | S | "Taking you to secure payment" | gateway URL | — |
| W1-20 K | `/checkout/result` | S | Server-polled outcome | order status | confirming / success / pending long / failed / cancelled / review / rejected (with reason) / expired / already owned |
| W1-21 K | `/account` | S | Continue card, enrolled cards + progress | my courses, last node | empty; refunded = access ended |
| W1-22 | `/learn/[slug]` | S | Progress, Resume; tabs Content (ticks, quiz badges) / Overview | outline + progress | 100% panel |
| W1-23 K | `/learn/[slug]/[nodeId]` | S | Outline sidebar/drawer, content by type, attachments, prev / mark complete / next | node, signed URL, progress | processing; link expired; host down; access ended; lesson removed |
| W1-24 | same (quiz) | S | Quiz meta, attempts, best score, Start/Retry, Skip | quiz, my attempts | attempts used up; resume attempt |
| W1-25 K | same (attempt) | S | Dots, one question/screen, prev/next, submit, save & exit (autosave) | attempt | leave confirm; offline |
| W1-26 | same (result) | S | Score, pass/fail if pass mark, review, Retry, Continue | attempt result | — |
| W1-27 | `/about` | all | Static text | — | — |
| W1-28 | `/contact` | all | Support email, social; form NEW | — | — |
| W1-29 | `/terms` `/privacy` `/refund-policy` | all | Client text (Q12); cookie notice NEW | — | — |
| W1-30 | 404 / 500 / maintenance | all | Friendly line, home + catalog links | — | — |
| W1-31 | emails | — | Verify, reset, receipt, refund (en+bn) | — | packages/emails, not web |

## Iteration 2 — Studio (`/studio`, T + CA; CA-only items not drawn for T)
| ID | Route | Roles | Key sections | Data | States |
|---|---|---|---|---|---|
| W2-01 | `/first-login` | T | Welcome, temp-password note, new password | me | temp expired |
| W2-02 | `/studio` | T | Create course, summary cards, course cards, needs-attention, recent activity | my courses, stats | no courses |
| W2-03 | `/studio/courses` | T | List: status, my role, students, edited; filters, search | my courses | — |
| W2-04 | `/studio/courses/new` | T | Title, language, overview (Tiptap), thumbnail, slug | — | — |
| W2-05 | `/studio/courses/[id]/…` | T CA | Header (status, saved, Preview, Publish CA), tabs Content/Details/Students + CA: Team/Pricing/History/Settings | course + my course role | conflict banner |
| W2-06 | `…/details` | T | Title, overview, thumbnail, language, slug (redirect warning) | course | language lock (Q18) |
| W2-07 K | `…/content` | T | Tree with DnD (keyboard+touch), chips, free-preview toggle, add-at-level, side checklist | nodes | empty; invalid drop; delete confirm with count |
| W2-08 K | `…/lessons/[nodeId]` | T | Breadcrumb, title, Tiptap, main media, attachments, free preview, draft/live bar, Publish | draft + live revision | publish blocked list; stale edit; autosave fail |
| W2-09 | dialog | T | Drop zone, limits, progress, video processing | presigned upload | ready / failed / replace |
| W2-10 NEW | `…/media` | T | Files, status, where used, delete (blocked if used) | media assets | — |
| W2-11 K | `…/quizzes/[nodeId]` | T | Settings (attempts, pass %), questions DnD, options, correct marks, explanation, validation, Publish | quiz | invalid quiz |
| W2-12 | preview mode | T A | W1 pages + preview banner, visitor/paid switch | — | — |
| W2-13 | `…/deleted` | T | Deleted items list; Request restore NEW | deleted nodes | — |
| W2-14 | `…/team` | CA | Teachers list, add (search existing), remove | course teachers | admin not removable |
| W2-15 | `…/pricing` | CA | Price (0 = free, 1–9 refused), coupon list + form | course, coupons | used coupon locked |
| W2-16 | `…/settings` | CA | Publish checklist, unpublish, delete (type name) | course | delete blocked if students |
| W2-17 | `…/history` | CA | Timeline + filters, before/after | audit rows | — |
| W2-18 | `…/students` | T | Summary cards, student table (names only, Q20) | enrollments + progress | — |
| W2-19 NEW | `/studio/earnings` | T | Per-course share, earned, paid, balance; payouts | earnings | — |
| W2-20 | `/studio/account` | T | Photo, name, bio, headline NEW, language, password | me | — |
| W2-21 | `/studio/help/uploads` | T | Static guide | — | — |
| W2-22 | emails | — | Welcome (temp pw), reset, added-to-course NEW | — | packages/emails |

## Iteration 3 — Admin (`/admin`, A only)
| ID | Route | Key sections | Data | States |
|---|---|---|---|---|
| W3-01 K | `/admin` | Date range, KPI tiles vs prev, revenue chart, top courses/sources, needs-attention counts | rollups + live | day-one empty |
| W3-02 | `/admin/users` | Tabs Students/Teachers/Admins; search, filters; row actions; Create teacher | users | — |
| W3-03 K | `/admin/users/[id]` | Header; tabs Overview/Courses/Orders/Sign-in/History; suspend, reactivate, reset, grant, deactivate (reason) | user detail | last-admin / teacher-with-courses guards |
| W3-04 K | `/admin/teachers/new` | Name, email, language, generated temp pw (shown once), bio, welcome switch | — | email used |
| W3-05 | `/admin/courses` | All courses table, filters, unpublish | courses | — |
| W3-06 | `/admin/courses/[id]` | Tabs Team/Outline/Students/Orders/Pricing and coupons/History; set price; change admin; unpublish | course detail | — |
| W3-07 | `/admin/deleted` | Deleted batches across courses; Restore (reason) | deleted nodes | parent deleted; sort conflict; not batch root |
| W3-08 | `/admin/enrollments` | List, filters, Grant (reason), Revoke | enrollments | — |
| W3-09 | `/admin/orders` | Table + quick tabs + filters | orders | — |
| W3-10 K | `/admin/orders/[id]` | Summary, attempts, refunds, enrollment, shares, ledger, raw gateway msgs; Create refund | order detail | — |
| W3-11 K | `/admin/payments` | Tabs Needs review / Duplicates / Stuck / Failed; student, bKash number and transaction ID; Approve / Reject (reason) | payments | — |
| W3-11b | `/admin/payment-methods` | Super Admin only: bKash on/off, number, account type, QR code image, instructions; SSLCommerz shown as not connected (D-059) | payment methods | bKash on without a number |
| W3-11c | `/admin/marketing` | Super Admin only: Meta tracking on/off, Pixel ID, access token, test event code and test button, Meta domain and Google Search codes (D-060) | marketing settings | on without an ID or token; Meta refuses the test; test code left in |
| W3-12 K | `/admin/refunds` | List; create form (remaining, method, ref, revoke switch, window override) | refunds | window passed |
| W3-13 | `/admin/coupons` | All coupons, platform coupon form, pause/resume | coupons | — |
| W3-14 | `/admin/revenue-shares` | Rates per course with history; ≤100% | shares | — |
| W3-15 | `/admin/payouts` | Balances; teacher detail; record/cancel payout; adjustment | earnings, payouts | — |
| W3-16 | `/admin/ledger` | Account balances, reconciliation card, entries | ledger views | red mismatch |
| W3-17 | `/admin/analytics` | M-metric tiles, links, freshness note | rollups | low data |
| W3-18 K | `/admin/analytics/acquisition` | #1, #5, ad-spend entry list | rollups, ad_spend | untagged = Direct |
| W3-19 K | `/admin/analytics/courses` | #2, #3, #7, #8 per course | rollups | — |
| W3-20 | `/admin/analytics/sales` | #4, #6, #10 | rollups | — |
| W3-21 | `/admin/analytics/engagement` | #9, #11, #12 | rollups, search_logs | — |
| W3-22 NEW | `/admin/settings` | Refund window, order TTL, gateway min/max, attempts, lockout; reason | platform_settings | — |
| W3-23 | `/admin/audit` | Searchable log, DB_DIRECT in red, detail drawer | audit_logs | — |
| W3-24 | `/admin/jobs` | Queue health, failed jobs + Retry, outbox backlog, backup status | worker API | — |
| W3-25 NEW | `/admin/monitoring` | Tabs sharing / sign-in problems / email delivery | views, logs | — |
| W3-26 | `/admin/account` | Name, email, language, password | me | — |
| W3-27 | emails | Review needed, duplicate, refund done, teacher created | — | packages/emails |

Count: 80 deliverables (31 + 22 + 27) in 18 modules; 76 web pages/variants + 4 email sets. NEW: W1-06, W1-07, W2-10, W2-19, W3-22, W3-25 + parts of others.
