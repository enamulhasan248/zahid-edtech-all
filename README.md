# Dhrubo Academy — workspace

One folder for all the work. The code lives in its own two repos, included here as Git submodules:

| Path | What |
|---|---|
| `be/` | [dhruboacademy-be](https://github.com/enamulhasan248/dhruboacademy-be): NestJS API, worker, database, server setup ([README](be/README.md)) |
| `fe/` | [dhruboacademy-fe](https://github.com/enamulhasan248/dhruboacademy-fe): Next.js web app ([README](fe/README.md)) |
| `Agentic_AI_Docs/` | Condensed context for AI sessions; start with its `README.md` and `state.md` |
| `Documents/` | Source specs and the prototype |
| `Content/` | Logos, course thumbnails, design mockups |
| `infra/` | Older hosting scripts (laptop, single VM); the live server setup is `be/deploy/` |

## New device
Needs Git, Node 22, pnpm 12 and Docker.
```
git clone --recurse-submodules https://github.com/enamulhasan248/zahid-edtech-all.git
cd zahid-edtech-all
git submodule foreach "git switch staging"
```
Cloned without `--recurse-submodules`? Run `git submodule update --init`, then the last line above.

Then follow "Local development" in `be/README.md`, then in `fe/README.md`. Env files are never committed: copy yours to
`be/apps/api/.env` and `fe/apps/web/.env.local`, or copy the `.env.example` next to each (enough for local work).

## Daily work
- **Start:** `git pull`, then `git -C be pull` and `git -C fe pull`.
- **Code:** commit and push inside `be/` or `fe/` (feature branch → `staging` → `production`).
- **Docs and content:** commit and push here.
- **After pushing code:** `git add be fe`, commit and push here, so this repo points at the new code versions.

Never commit `.env*`, `Documents/Credentials.txt` or `Agentic_AI_Docs/Secrets.txt`: all three repos are public.
