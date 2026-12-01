# State
Last updated: 2026-12-02

## Phase
Backend Phase 3 — Slices 0–5 + BE-6.1 + BE-6.3 DONE. Waiting: approval of the BE-6.2 artifact proposal (Dockerfile, prod compose, Caddyfile, CI, runbook). Frontend paused after FE-010 (next FE-011).

## Done
- FE-001…FE-010; FE fixes D-039 (caller-owned Idempotency-Key, `/api/revalidate`, error copy). Web check green (35 tests).
- DB verified live: 101/101 (`pnpm test:db`), after D-032 collation + D-033 portable script.
- Repo: DB moved to `packages/db` (D-034), `packages/shared` (codes + status table + DTO types), Turborepo, compose Redis / S3 (SeaweedFS, D-040) / Mailpit.
- Slice 0 (BE-0.1…0.6): `apps/api` pipeline, ports + stubs, health, worker (queues, registry, scheduler, outbox relay). 14 unit + 16 API tests; `pnpm check` (turbo) 4/4 green.

- Slice 1 (BE-1.1…1.5): auth (sessions, rotation, lockout, verify/reset), /me, admin users + teachers, touch, auth emails; migrations + `pnpm db:setup` (D-041); emails package (D-042). 38 unit + 41 API tests.
- Slice 2 (BE-2.1…2.6): courses, teachers, coupons, content tree + drafts + publish/delete, media uploads + webhook + cleanup, quiz builder, cache invalidation via outbox. 43 unit + 60 API tests.
- Slice 3 (BE-3.1…3.4): catalog + outline cache + search log + teachers, lesson view + signed media URLs (fn_can_access_node), public image redirect (D-043), progress, quiz taking. 44 unit + 70 API tests.
- Slice 4 (BE-4.1…4.4): idempotency, coupon check, orders, payments via stub gateway (stateless val_id), IPN/redirect handler, reconcile + expire jobs, refunds (manual + gateway), receipt / refund / review emails. Payment scenario suite green incl. ledger reconciliation. 46 unit + 83 API tests.
- Slice 5 (BE-5.1…5.6): admin courses/restore/enrollments, orders + payment review + coupons, payouts + ledger, analytics events + rollups + #1–#12, audit, ops (settings, jobs/DLQ, monitoring, ledger check, purge, backup). 47 unit + 97 API tests; 109 OpenAPI paths.
- Slice 6: BE-6.1 hardening (route-wide permission test, headers, pino + redaction, Sentry, SSM); BE-6.3 final verification: trace 53/56 done (X-01 stub gateway, X-05 web-only, X-09 needs Caddy + a real backup run), payment scenario suite, end-to-end journey test. 49 unit + 103 API tests; `pnpm check` 5/5; DB 101/101.

## How to run
- Services: `docker compose up -d --wait` (MySQL :3307 root/root, Redis :6380, S3 :8333 localdev/localdev-secret, Mailpit :8025).
- API checks: `pnpm --filter @shikhi/api check` (rebuilds `edtech_api_test`; `API_TEST_REUSE_DB=1` skips). Whole repo: `pnpm check`.
- Build order: `@shikhi/db` and `@shikhi/shared` build to `dist/` first (turbo `^build`).
- Windows: `python3` is the Store stub; scripts use `python`. Don't kill node by image name (VS Code uses node); use `timeout`.

## Key facts
- `payment_gateway_events`: raw columns + `signature_valid` frozen at insert (trg_pge_bu); only processing columns / payment_id update later.
- Gateway validation runs inline in the IPN / redirect request (not queued); failures are picked up by `payments.reconcile`.
- Prisma 7 errors: SIGNAL text in `meta.driverAdapterError.cause.originalMessage`; duplicate key = P2002 (no "Duplicate entry"); handled in `apps/api/src/common/errors.ts`.
- `packages/db` build uses `rewriteRelativeImportExtensions` (generated client imports `.ts`).
- OpenAPI: `pnpm --filter @shikhi/api build && node dist/openapi.js` → `apps/api/openapi.json` (no contract paths yet).

## In progress
- Nothing.

## Next step (exact)
On approval: BE-6.2 artifacts. Then: SSLCommerz sandbox adapter when credentials arrive (D-038); FE work resumes at FE-011 (switch the web client to the live API).

## Open questions / blockers
- To confirm with user: D-042 (plain TS emails), D-043 (public image redirect).
- Not enforced server-side: `mustChangePassword` (web redirects to /first-login). Two-tab refresh race: 10 s grace (`REFRESH_REUSE_GRACE_MS`).
- Local S3 (SeaweedFS) ignores POST-policy conditions; AWS S3 enforces them; `complete` re-checks type + size either way.
- Upload limits chosen (not in docs): video 2 GB, PDF 50 MB, image 10 MB, file 100 MB (`media.service.ts LIMITS`).
- External (stubs in place): video host, email provider, SSLCommerz (later, D-038), domain.
- Bangla brand name (D-019); Bangla error copy draft (Brief Q10).
- Needs DB later (D-015 NEW): teacher headline, reviews, restore requests, certificates, contact messages.

## Doc inconsistencies noted (not edited)
- Spec header v0.1 vs filename v1.1; Spec §6 says schema TBD but DB is done.
- V-05 verification at register vs DB at purchase (Q5 default: login allowed, buy blocked).
- Plan's `docs/decisions.md` → here `Agentic_AI_Docs/decision.md`. DB has `TRUE_FALSE` quiz type.
- Only the IPN comes from SSLCommerz IPs; success/fail/cancel are browser POSTs (parked, D-038).
- `mapDbError()` built-in status table unused by the API (shared table wins); file left unchanged.
