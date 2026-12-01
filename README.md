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
