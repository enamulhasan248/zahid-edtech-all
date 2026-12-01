# State
Last updated: 2026-12-01

## Phase
Backend Phase 2 (plan) — waiting for the user's approval of the backend plan. Frontend paused after FE-010 (next FE task FE-011).

## Done
- Frontend FE-001…FE-010 on `main` (see backlog §0). Check: `pnpm --filter @shikhi/web check` green.
- Backend Phase 0: source docs read; DB verified on live MySQL 8.4 — **101/101 edge-case tests pass** (`bash tools/test-db.sh`) after D-032 (collation `utf8mb4_unicode_ci`) and D-033 (Windows-portable script). Commit `0f83d82`.
- Backend Phase 1: context files `backend-spec.md`, `api-contract.md`, `error-codes.md`, `requirements-trace.md`; `db-summary.md` + routines/views; backlog §6 BE-0.1…BE-6.3.

## Key facts for backend sessions
- DB package still at repo ROOT: `prisma/`, `prisma.config.ts`, `src/db/with-audit.ts`, `src/generated/prisma` (gitignored), `test/`, `tools/` (D-017).
- Local MySQL: `docker compose up -d --wait mysql` → `127.0.0.1:3307`, root/root; test DB `edtech_test` (recreated by the suite).
- Windows: `python3` is the Store stub; scripts use `python`.
- Web calls today: `/auth/login|refresh|logout`, `/me`, `/courses`, `/search`, `/courses/:slug[/outline]`, `/teachers[/:id]`; refresh sends `x-requested-with: shikhi-web`.

## In progress
- Nothing. Plan presented; awaiting approval.

## Next step (exact)
On approval: BE-0.1 (`packages/shared`, DB package wiring per the approved option), then BE-0.2.

## Open questions / blockers
- Approval needed: backend plan + `api-contract.md` mismatches (P endpoints, items 1–7) + new code `IDEMPOTENCY_IN_PROGRESS`.
- External, not blocking (stubs/sandbox): video host (Bunny/Cloudflare), email provider (SES/Resend), SSLCommerz sandbox credentials, domain.
- FE follow-ups from contract: Idempotency-Key per user action; `/api/revalidate` route; 4 missing error codes.
- Bangla brand name (D-019); Bangla error copy draft (Brief Q10).
- Needs BE/DB later (D-015 NEW): teacher headline, reviews, restore requests, certificates, contact messages.

## Doc inconsistencies noted (not edited)
- Spec header v0.1 vs filename v1.1; Spec §6 says schema TBD but DB is done.
- V-05 verification at register vs DB at purchase (Q5 default: login allowed, buy blocked).
- Plan's `docs/decisions.md` → here `Agentic_AI_Docs/decision.md`. DB has `TRUE_FALSE` quiz type.
- Prompt says "IP allowlist on the gateway routes": only the IPN comes from SSLCommerz IPs; success/fail/cancel are browser POSTs.
- `mapDbError()` status table (with-audit.ts) covers ~30 codes; others default 422 (e.g. `NOT_ENROLLED` should be 403) → replaced by shared table.
