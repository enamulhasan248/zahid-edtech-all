# Frontend backlog (build order) — DRAFT until Phase 2 plan is approved
Status: todo / doing / done / blocked. Pages → `frontend-spec.md`. NEW items are in section 5 (D-015); build each right after its parent page.

## 0. Foundation
| ID | Task | Depends | Status |
|---|---|---|---|
| FE-001 | Approve Phase 2 plan; answer open questions in state.md | — | todo |
| FE-002 | git init + .gitignore; monorepo skeleton (pnpm workspace, Turborepo) without moving DB files | FE-001 | todo |
| FE-003 | Scaffold `apps/web`: Next.js 16, TS strict, ESLint, Prettier; scripts lint/typecheck/build | FE-002 | todo |
| FE-004 | Tailwind theme from DS tokens; fonts Archivo + Noto Sans Bengali; global focus/selection styles | FE-003 | todo |
| FE-005 | next-intl: `[locale]` routing en/bn, middleware, message files, LanguageSwitcher | FE-003 | todo |
| FE-006 | Format utils: money (BDT/৳), dates (Asia/Dhaka), numbers + unit self-check | FE-005 | todo |
| FE-007 | API layer: types from db-summary, `ApiError`, client with auth/refresh/idempotency, mock mode switch | FE-003 | todo |
| FE-008 | Mock fixtures (5 courses, outline, teachers, students, orders) + mock endpoints for public catalog | FE-007 | todo |
| FE-009 | Query provider, error-code → i18n map (all DB codes), toast/banner system | FE-005, FE-007 | todo |
| FE-010 | Auth session context (in-memory token, role, course roles), `<Can>`, role-aware 404 guard per route group | FE-007 | todo |

## 1. Kit + shells
| ID | Task | Depends | Status |
|---|---|---|---|
| FE-011 | shadcn primitives restyled: Button, Input, Select, Checkbox, Radio, Switch, Tabs, Dialog, Dropdown, Accordion, Tooltip-free | FE-004 | todo |
| FE-012 | Kit: StatusBadge, Avatar, ProgressBar, Skeleton, EmptyState, ErrorState, Banner, ConfirmDialog (+reason) | FE-011 | todo |
| FE-013 | Kit: CourseCard, PriceBlock, OutlineTree (read-only) | FE-012 | todo |
| FE-014 | Public shell (header, search, avatar menu 3 variants, footer) + Bare auth shell | FE-010, FE-012 | todo |
| FE-015 | Error pages W1-30 (404, 500, maintenance), offline notice | FE-014 | todo |

## 2. Iteration 1 — public, auth, account, checkout, learning
| ID | Task | Depends | Status |
|---|---|---|---|
| FE-016 | W1-01 Home (without NEW blocks) | FE-013, FE-014 | todo |
| FE-017 | W1-02 Catalog (filters, sort, URL state) | FE-016 | todo |
| FE-018 | W1-03 Search | FE-017 | todo |
| FE-019 | W1-04 Course page (all variants, sticky buy bar) | FE-013 | todo |
| FE-020 | Attribution: anon_id, UTM touch, page_view/page_leave beacons (mocked) | FE-019 | todo |
| FE-021 | W1-08 Sign up + W1-09 Check email + W1-10 Verify result | FE-014 | todo |
| FE-022 | W1-11 Login (role redirect, lockout) + W1-14 Suspended | FE-021 | todo |
| FE-023 | W1-12 Forgot + W1-13 Reset | FE-022 | todo |
| FE-024 | Account shell + W1-21 My learning | FE-022 | todo |
| FE-025 | W1-15 Profile | FE-024 | todo |
| FE-026 | W1-16 Orders + W1-17 Order detail | FE-024 | todo |
| FE-027 | W1-18 Checkout (coupon, all blocked states) + W1-19 Redirect | FE-019, FE-022 | todo |
| FE-028 | W1-20 Payment result (polling, 8 variants) | FE-027 | todo |
| FE-029 | Learning shell + W1-22 Course home | FE-024 | todo |
| FE-030 | W1-23 Player: text (Tiptap read-only), image, attachments, progress | FE-029 | todo |
| FE-031 | W1-23 Player: PDF (react-pdf) + video (provider stub), signed-URL expiry | FE-030 | todo |
| FE-032 | W1-24/25/26 Quiz intro, attempt, result | FE-030 | todo |
| FE-033 | W1-05 Free preview + paywall dialog | FE-030, FE-019 | todo |
| FE-034 | W1-27 About, W1-28 Contact (email only), W1-29 Legal template | FE-014 | todo |
| FE-035 | Responsive + Bangla pass on Iteration 1 KEY pages | FE-016…FE-034 | todo |

## 3. Iteration 2 — Studio
| ID | Task | Depends | Status |
|---|---|---|---|
| FE-036 | W2-01 First login | FE-022 | todo |
| FE-037 | Studio shell + W2-02 Dashboard + W2-03 My courses | FE-010, FE-012 | todo |
| FE-038 | W2-04 Create course + W2-06 Details (Tiptap editor) | FE-037 | todo |
| FE-039 | W2-05 Workspace shell (role tabs, saved indicator, stale-edit dialog) | FE-037 | todo |
| FE-040 | W2-07 Outline builder (dnd-kit, rules, keyboard) | FE-039 | todo |
| FE-041 | W2-08 Lesson editor (draft/live, autosave, publish) | FE-040 | todo |
| FE-042 | W2-09 Upload panel (presigned mock, progress, processing) | FE-041 | todo |
| FE-043 | W2-11 Quiz editor | FE-040 | todo |
| FE-044 | W2-12 Preview mode banner on W1 pages | FE-039 | todo |
| FE-045 | W2-13 Deleted items (no request button) | FE-040 | todo |
| FE-046 | W2-14 Team, W2-16 Settings (publish/unpublish/delete) | FE-039 | todo |
| FE-047 | W2-15 Pricing + coupons (S) | FE-039 | todo |
| FE-048 | W2-17 History (S), W2-18 Students (S) | FE-039 | todo |
| FE-049 | W2-20 Account, W2-21 Upload guide | FE-037 | todo |

## 4. Iteration 3 — Admin
| ID | Task | Depends | Status |
|---|---|---|---|
| FE-050 | Admin shell + DataTable (search, filters, sort, pagination, URL state) | FE-012 | todo |
| FE-051 | W3-02 Users, W3-03 User detail, W3-04 Create teacher | FE-050 | todo |
| FE-052 | W3-05/06 Courses + detail (change admin, unpublish), W3-07 Restore | FE-050 | todo |
| FE-053 | W3-09 Orders, W3-10 Order detail | FE-050 | todo |
| FE-054 | W3-11 Payment review | FE-053 | todo |
| FE-055 | Charts kit (KPI tile, line, bar, funnel) + W3-01 Dashboard | FE-050 | todo |
| FE-056 | W3-17…W3-20 Analytics (M metrics first) | FE-055 | todo |
| FE-057 | W3-08 Enrollments, W3-12 Refunds, W3-13 Coupons (S) | FE-053 | todo |
| FE-058 | W3-14 Revenue shares, W3-15 Payouts, W3-16 Ledger (S) | FE-053 | todo |
| FE-059 | W3-21 Engagement, W3-18 ad spend (S) | FE-056 | todo |
| FE-060 | W3-23 Audit, W3-24 Jobs, W3-26 Account | FE-050 | todo |
| FE-061 | Responsive + Bangla pass on studio and admin (Q8 rules) | FE-036…FE-060 | todo |

## 5. NEW items (D-015: build on mocks; DB/API gaps → "needs BE" in state.md)
| ID | Task | Depends | Status |
|---|---|---|---|
| FE-062 | W1-06 Teachers directory + W1-07 Teacher profile (+ headline field, header link, home strip) | FE-019 | todo |
| FE-063 | Reviews block (read-only) + average rating on W1-01, W1-04 | FE-019 | todo |
| FE-064 | Print/save receipt on W1-17 | FE-026 | todo |
| FE-065 | Contact form W1-28 + analytics cookie notice | FE-034 | todo |
| FE-066 | Completion certificate panel on W1-22 | FE-029 | todo |
| FE-067 | W2-10 Media library | FE-042 | todo |
| FE-068 | Request restore on W2-13 + status on W3-07 | FE-045, FE-052 | todo |
| FE-069 | W2-19 Earnings | FE-037 | todo |
| FE-070 | W3-22 Platform settings | FE-050 | todo |
| FE-071 | W3-25 Access monitoring + email delivery | FE-050 | todo |

Out of web scope: email templates W1-31, W2-22, W3-27 (packages/emails, with backend).
