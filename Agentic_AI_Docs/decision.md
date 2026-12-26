# Decision log
Format: `ID | Date | Decision | Why | Status`. "Doc" = fixed in source docs (approved by the client there).

| ID | Date | Decision | Why | Status |
|---|---|---|---|---|
| D-001 | 2026-11-01 | Modular monolith: NestJS 11 API + worker, Next.js web (Arch §1) | Team size, load, deadline | approved (Doc) |
| D-002 | 2026-11-01 | Frontend: Next.js App Router + TypeScript (Spec §4, Arch §3); version → D-016 | SSR/ISR for ad landing pages | approved (Doc) |
| D-003 | 2026-11-01 | UI: Tailwind + shadcn/ui on Radix (Plan Ph0, Arch §5) | Fast, accessible, headless | approved (Doc) |
| D-004 | 2026-11-01 | i18n: next-intl, locale in URL `/en` `/bn`, Noto Sans Bengali (Arch §5) | X-10, ad links keep language | approved (Doc) |
| D-005 | 2026-11-01 | Forms/data: React Hook Form + Zod + TanStack Query (Spec §4) | Reliable forms, cached calls | approved (Doc) |
| D-006 | 2026-11-01 | Editor Tiptap (JSON, never HTML); tree DnD dnd-kit + fractional-indexing (Arch §5) | T-03, XSS safety | approved (Doc) |
| D-007 | 2026-11-01 | REST `/api/v1` + OpenAPI; errors `{code,message,details,requestId}` (Arch §4) | Typed client, translated codes | approved (Doc) |
| D-008 | 2026-11-01 | Auth: JWT access 15 min in memory; rotating refresh in httpOnly cookie `/api/v1/auth`; 401 → 1 silent refresh (Arch §6) | Security | approved (Doc) |
| D-009 | 2026-11-01 | DB MySQL 8.4 + Prisma 7; files S3 private + presigned; video via `VideoProvider` port (Spec §3.8 #6) | Client decision | approved (Doc) |
| D-010 | 2026-11-01 | Repo: pnpm + Turborepo, `apps/web`, `apps/api`, `packages/{db,shared,emails,config}` (Arch §3) | Shared types | approved (Doc) |
| D-011 | 2026-11-06 | Hidden areas return the normal 404, no 403, no disabled placeholders (Brief §2.6) | Role invisibility | approved (Doc) |
| D-012 | 2026-11-06 | One login for all roles; redirect by role (Brief W1-11) | Simplicity, no role hints | approved (Doc) |
| D-013 | 2026-12-01 | Build FE against a typed API client with mock adapters, swap for generated OpenAPI client later | Backend not built yet | approved |
| D-014 | 2026-12-01 | Visual base = prototype: its inline palette `C` (pastels + `#f35252`) and status colours win over DS mono red; DS structure kept (radius 0, Archivo + Noto Sans Bengali, 2px rules) | User: follow the prototype | approved |
| D-015 | 2026-12-01 | Build all Brief NEW items (teachers dir/profile, reviews, earnings, media library, settings, monitoring, request restore, certificate, contact form, cookie notice, print receipt); FE on mocks, DB/API additions flagged for later | User | approved |
| D-016 | 2026-12-01 | Latest stable: Next.js 16 (16.4.6), React 19, Tailwind 4, next-intl 4; Arch §3 updated | User: most recent stable | approved |
| D-017 | 2026-12-01 | Create `apps/web` beside root DB package now; move DB to `packages/db` later only with approval | Don't touch DB | approved |
| D-018 | 2026-12-01 | git init the project root | Commits required | approved |
| D-019 | 2026-12-01 | Brand "Shikhi" in both locales for now (Bangla page too); revisit a Bangla name later | User | approved |
| D-020 | 2026-12-01 | Follow Brief Q1–Q24 defaults until told otherwise | User | approved |
| D-021 | 2026-12-01 | Prototype is final for design feedback (screenshot notes already applied there) | User | approved |
| D-022 | 2026-12-01 | Ignore all deadlines / plan dates | User | approved |
| D-023 | 2026-12-01 | Root `pnpm-workspace.yaml` gets `packages: [apps/*]`, prisma allowBuilds true; Turborepo added with `apps/api` | Minimal change, nothing to orchestrate yet | approved |
| D-024 | 2026-12-01 | Charts: Recharts 3 behind own typed chart components fed only by API data; handle empty/low/large data | Real data later must work unchanged | approved |
| D-025 | 2026-12-01 | Mock login with demo accounts per role through the normal login page | Test all role views pre-backend | approved |
| D-026 | 2026-12-01 | Unit tests: Jest + Testing Library (Arch); Playwright later | Arch doc | approved |
| D-027 | 2026-12-01 | Focus ring = 2px ink, not red (`#f35252` < 3:1 on ground) | WCAG 1.4.11 | approved |
| D-028 | 2026-12-01 | Default locale `en` (prototype); proxy negotiates Accept-Language; `/` → `/en` or `/bn` | Not set in docs | approved |
| D-029 | 2026-12-01 | Numbers: Western digits + en-US grouping in both locales (prototype `M()`), not lakh grouping | Brief Q11 default | approved |
| D-030 | 2026-12-01 | API-level error codes + HTTP statuses registered in Arch §4 Errors; `lib/api/error-codes.ts` mirrors them | Backend contract | approved (Doc) |
| D-031 | 2026-12-01 | Next 16 Cache Components on: public pages `'use cache'` + `cacheTag('course:<id>')`; locale via `next/root-params`; `proxy.ts` | Next 16 defaults, Arch ISR intent | approved (follows D-016) || D-032 | 2026-12-01 | DB/server default collation `utf8mb4_unicode_ci` (= Prisma's table collation); was `0900_ai_ci`, which broke every routine param vs column compare. apply-sql, docker-compose, DB doc + README updated; RDS parameter group must use it | First live run: suite failed; 101/101 pass after | approved |
| D-033 | 2026-12-01 | `tools/test-db.sh` portable on Windows (python3/python fallback, UTF-8, strip CR) | False "002 stale" on Windows | approved |
| D-034 | 2026-12-02 | Move root DB package into `packages/db` (`@shikhi/db`) unchanged via git mv; supersedes D-017 | Arch §3 layout; API needs it as a workspace package | approved |
| D-035 | 2026-12-02 | Local compose adds Redis 7 (AOF), MinIO (S3), Mailpit (SMTP) | Arch §10 local env | approved |
| D-036 | 2026-12-02 | API tests use the compose MySQL + Redis (DB `edtech_api_test`), not Testcontainers | Windows-friendly, same server settings | approved |
| D-037 | 2026-12-02 | `api-contract.md` P endpoints + mismatches 1–7 approved; new code `IDEMPOTENCY_IN_PROGRESS` (409); access-check mapping 404 / 403 `NOT_ENROLLED` | Contract reconciled with web | approved |
| D-038 | 2026-12-02 | SSLCommerz real integration later: build `PaymentGateway` port + stub/fixture adapter only; allowlist question parked | User | approved |
| D-039 | 2026-12-02 | FE fixes: Idempotency-Key per user action, `/api/revalidate` route, missing error codes | Contract mismatches 2, 4, 6 | approved |
| D-040 | 2026-12-02 | Local S3 stand-in = SeaweedFS 4.56 (`s3` service, :8333) instead of MinIO | MinIO images no longer pullable from Docker Hub / quay | approved (follows D-035) |
| D-041 | 2026-12-02 | `packages/db/prisma/migrations` = init (migrate diff) + rules (001) + audit_triggers (002) snapshots; `pnpm db:setup` creates DB + `migrate deploy`. Later schema changes = new migrations | Dev DB + staging/prod deploys | approved |
| D-042 | 2026-12-02 | `packages/emails`: plain TS templates (en+bn, inline HTML) instead of React Email; welcome email has no temp password (shown once to admin); link tokens minted in the worker so no secret sits in outbox | Fewer deps; no secrets in DB | proposed — in use, confirm |
| D-043 | 2026-12-02 | Public images (course thumbnails, avatars) via stable `GET /media/:id/public` → 302 to a 5-min signed URL; asset `visibility = PUBLIC` when set as thumbnail | ISR-cached pages can't hold expiring URLs; bucket stays private | proposed — in use, confirm |
| D-044 | 2026-12-03 | Web talks to the live API only; mock transport + fixtures removed (supersedes D-013, D-025) | Backend complete; FE/BE must stay in sync | approved |
| D-045 | 2026-12-03 | Lean UI stack: native `<dialog>`/`<details>`/forms + API field errors, own SVG charts, browser PDF viewer; keep Tiptap + dnd-kit (narrows D-003, D-005, D-024; react-pdf dropped) | Fewer deps, exact prototype look | approved |
| D-046 | 2026-12-03 | Brief NEW items get DB + API: `users.headline`, `course_reviews`, `node_restore_requests`, `contact_messages` (migration 20261203000000_new_items, rules `003_new_items.sql`, 2 tables audited); certificate derived from `enrollments.completed_at`; avatar upload `POST /me/avatar` (supersedes D-015 "FE on mocks") | User | approved |
| D-047 | 2026-12-03 | Frontend work on branch `feat/web-frontend`, one commit per slice | User | approved |
| D-048 | 2026-12-03 | Stub checkout page CSP `form-action` also allows WEB_ORIGIN (the post-payment 303 back to the web was blocked in real browsers); progress PUT retries once on the first-view insert race (409) | Found by browser E2E | approved (bug fixes) |
| D-049 | 2026-12-03 | Demo seed `pnpm --filter @shikhi/api seed:demo` (local only): admin, 4 teachers, 4 students, 5 courses via the real API, purchases through the stub gateway; password `shikhi-demo-2026` | Usable dev data | approved |
| D-050 | 2026-12-03 | Use .gitignore as written: build outputs (dist, dist-worker, .next, .turbo), generated Prisma client, .env*, Credentials.txt, scratch files are not tracked (supersedes the "commit full working state" commit d7bdbe2) | User | approved |
| D-051 | 2026-12-16 | Hosting moves to one Hostinger KVM VPS: Docker Compose (web, api, worker, MySQL 8.4, Redis, SeaweedFS, Caddy), web + API on one domain, files on a subdomain (`hostinger-kvm-plan.md`). R1–R5 done; R6–R9 later. MySQL stays | Client change of plan; replaces Arch §10 EC2/RDS and Vercel + laptop | approved (R1–R5) |
| D-052 | 2026-12-24 | `zahid-edtech-all` is the single workspace: docs + content here, code in dhruboacademy-be / -fe as submodules `be/`, `fe/`; the old code copy was removed (kept in history) | User: one directory, two code repos | approved (submodule layout chosen by Claude) |
| D-055 | 2026-12-26 | Super Admin, Admins and teachers only view courses; they are never students. No buying, coupons, orders, saved progress, reviews, certificates or My Learning: those API routes are for `STUDENT` only (others 404), and access cannot be granted to staff. Admins and a course's own teachers open every lesson in preview mode (quiz attempts never count); other teachers open free preview lessons only. Old staff purchases stay on record but no longer open the course (`008_staff_view.sql`). Top bar: Admin Console (Super Admin, Admin), My Studio (teacher), My Learning (student). Replaces the Q23 default that let teachers buy other teachers' courses | User | approved |
| D-056 | 2026-12-26 | The Super Admin can do everything, the studio included. Admins have no studio and no `studio.*` permission: they cannot open the course builder or create, change, publish or delete course content, media or quizzes. By menu permission they keep the admin course page (unpublish, change course admin to any active teacher, history, students, orders, coupons, reviews) and restoring deleted content (`admin.deleted.restore`). `admin.courses.update` removed | User: course content belongs to teachers | approved |
| D-057 | 2026-12-26 | Pricing and coupons: the Super Admin and Admins set any course's price on the admin course page (new permission `admin.courses.setPrice`) and manage coupons on `/admin/coupons`. Teachers have no `studio.pricing.*` permission by default; the Super Admin gives it per teacher (or in the Teacher template), and the teacher must also be the course admin. A migration gives existing admins the price and takes pricing from the Teacher template and every existing teacher | User | approved |
| D-058 | 2026-12-26 | Reviews are final: a student sends one review (stars + optional text) per course and cannot change it afterwards; a second `PUT /me/reviews/:courseId` returns `DUPLICATE`. Replaces the edit-in-place rule of D-046. Admins can still hide or show it | User | approved |
