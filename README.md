# Shikhi — EdTech Platform (Phase 1)

pnpm + Turborepo monorepo.

| Path | What |
|---|---|
| `apps/web` | Next.js 16 web app (`@shikhi/web`) |
| `apps/api` | NestJS 11 API + worker (`@shikhi/api`) |
| `packages/db` | Database design: Prisma schema, SQL rules + audit triggers, `withAudit()`, DB edge-case suite ([README](packages/db/README.md)) |
| `packages/shared` | Contract shared by api + web: error codes + HTTP statuses, DTO types |
| `infra/` | Local service config (and later prod compose, Caddy) |
| `Documents/` | Source specs; `Agentic_AI_Docs/` condensed context for AI sessions |

Local services: `docker compose up -d --wait` → MySQL 8.4 :3307, Redis :6380, S3 (SeaweedFS) :8333, Mailpit :1025 / UI :8025.
DB suite: `pnpm test:db`. Build all: `pnpm build`.

## Run locally
0. After cloning: `pnpm install`, copy `apps/api/.env.example` → `apps/api/.env` and `apps/web/.env.example` → `apps/web/.env.local`, then `pnpm build` (generates the Prisma client and builds the shared packages; build output is not committed)
1. `docker compose up -d --wait` then `pnpm db:setup`
2. API: `pnpm --filter @shikhi/api dev` and the worker `pnpm --filter @shikhi/api dev:worker`
3. Demo data (once): `pnpm --filter @shikhi/api seed:demo` — every demo account uses `shikhi-demo-2026`
   (admin@shikhi.example · teachers nusrat@/rafiq@/tanvir@/maliha@shikhi.example · students ayesha@email.com, imran.h@email.com …)
4. Web: `pnpm --filter @shikhi/web dev` → http://localhost:3000
