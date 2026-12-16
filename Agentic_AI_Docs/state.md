# State
Last updated: 2026-12-16

## Phase
Frontend Phase 2 DONE on branch `feat/web-frontend` (D-047): all 76 web pages/variants of Iterations 1–3 + NEW items, on the live API.
Backend: Slices 0–6 done + NEW-items slice (D-046). Hosting: Hostinger KVM VPS (D-051, `hostinger-kvm-plan.md`); R1–R5 done (Dockerfile api/web targets, `infra/vm` compose + Caddy + env/S3 examples, tested locally); R6 done (`infra/vm/backup.sh`, restore tested), R7 done (`apps/api/scripts/create-admin.mjs`); R8, R9 (retire laptop/Vercel, CI) pending decision.

## Done (this session)
- Decisions D-044…D-049: live API only (mocks removed), lean UI stack, DB+API for NEW items, branch + per-slice commits, two bug fixes found by browser E2E, demo seed.
- DB: migration `20261203000000_new_items` (users.headline, course_reviews, node_restore_requests, contact_messages; rules 003; audit triggers regen).
- API: community module (reviews, contact), restore requests, certificate, avatar upload, headline; stub-checkout CSP fix; progress insert race fix. `test/community.api.ts`; full API suite green.
- Web: kit (native dialog/details/forms, DataTable, QueryView, SVG charts, Tiptap editor, dnd-kit tree), shells (public, auth, account, learn, studio, admin), every page in `frontend-spec.md`; en+bn messages (1578 keys, parity script). Lint, typecheck, 31 tests, `next build` green (build also works with no API: `buildFallback`).
- Browser E2E (playwright-core + system Chrome, scratch scripts, not in repo): purchase via stub gateway, studio build+publish, admin refund/teacher/settings; all pages smoke-tested for console/API errors.

## How to run (local)
1. `docker compose up -d --wait`; `pnpm db:setup` (applies migrations).
2. `pnpm --filter @shikhi/api dev` (+ `dev:worker` for emails, cache busting, analytics rollups).
3. Once: `pnpm --filter @shikhi/api seed:demo` (password `shikhi-demo-2026`: admin@shikhi.example, nusrat@/rafiq@/tanvir@/maliha@shikhi.example, ayesha@email.com …).
4. `pnpm --filter @shikhi/web dev` → http://localhost:3000. Web env: `apps/web/.env.local` (copy of `.env.example`).

## Key facts
- Analytics pages read rollups: worker runs "today" hourly (:05) and the last 3 days at 00:30 Dhaka; without the worker they show 0.
- Next 16: app screens are client components inside Suspense; instant-navigation insights opt-in only (`validationLevel: manual-warning`).
- Studio/admin page views are not sent to analytics (60/min event limit; not part of metrics #2/#3).
- `payment_gateway_events` raw columns frozen at insert; gateway validation inline; reconcile job picks up failures.
- Windows: `python3` is the Store stub; scripts use `python`. Don't kill node by image name; stop dev servers by port PID.

## Next step (exact)
User review of branch `feat/web-frontend` → merge. Then BE-6.2 on approval; SSLCommerz sandbox adapter when credentials arrive (D-038); Playwright suite in repo (D-026) using the scratch flows as a start.

## Open questions / blockers
- `.gitignore` was changed outside this work (ignores dist/, .env*, node_modules re-enabled) — left uncommitted for the user to decide.
- To confirm: D-042 (plain TS emails), D-043 (public image redirect).
- Legal texts (terms, privacy, refund) are drafts marked as such (Brief Q12). Support email `support@shikhi.example` is a placeholder.
- Demo seed has no videos (no sample MP4); video player is wired to signed URLs but untested with real media.
- External (stubs in place): video host, email provider, SSLCommerz (D-038), domain. Bangla brand name (D-019).
- Course history (CA) includes order/payment audit rows of that course (backend scope; review whether teachers should see them).
