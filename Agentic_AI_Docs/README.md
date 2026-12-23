# Agentic AI Docs — index

Condensed context for AI sessions. Source docs live in `Documents/` and win on any conflict.

**Code paths (D-052):** the docs name code as before the repo split. `apps/web` is now `fe/apps/web`; `apps/api`, `packages/db`, `packages/emails` are under `be/`; `packages/shared` exists in both (keep in step).

## Session protocol
1. **Start:** read ONLY `README.md` + `state.md`.
2. **During:** load other files only when the current task needs them.
3. **End:** update `state.md`; append to `decision.md` if anything was decided; update `backlog.md` status.

## Files
| File | Purpose | Load when |
|---|---|---|
| `state.md` | Current phase, done, next step, blockers | Always |
| `decision.md` | Decision log (proposed / approved) | Making or checking a decision |
| `architecture.md` | Stack, repo layout, layers, API, auth, envs, FE↔BE | Setting up code, API client, auth |
| `requirements.md` | Phase 1 feature IDs by module, priority, FE/BE | Scoping a page or task |
| `frontend-spec.md` | Page inventory: route, roles, sections, data, states | Building any page |
| `prototype-map.md` | What the prototype has, tokens, reuse vs rebuild, gaps | Styling, components, copy |
| `db-summary.md` | Entities, enums, procedures, functions, views | Types, mocks, repositories |
| `conventions.md` | Code standards, commits, definition of done | Writing or reviewing code |
| `backlog.md` | FE + BE tasks in build order with status | Picking the next task |
| `backend-spec.md` | 14 modules, ports, pipeline, errors, worker queues + schedule | Any backend work |
| `api-contract.md` | Every endpoint: guard, request → response, errors, IDs | Writing or calling an endpoint |
| `error-codes.md` | DB + API codes → HTTP → `errors.<CODE>` | Error handling, filter, web copy |
| `hostinger-kvm-plan.md` | Proposed move to one Hostinger KVM VPS (Docker Compose + Caddy) | Hosting, deploy, infra work |
| `requirements-trace.md` | Req ID → module, endpoint, test, status (master checklist) | Closing a slice, final check |

## Source documents (`Documents/`)
| Short name | File |
|---|---|
| Spec | `EdTech_Platform_Phase_1_Project_Documentation_v1.1.md` |
| Plan | `EdTech Platform — Phase 1 Project Plan.md` |
| Arch | `EdTech Platform — System Architecture (Phase 1).md` |
| Brief | `EdTech Platform Web Modules, Pages and Page Content (Wireframe and Mockup Brief).md` |
| DB | `edtech-database-design.md` (= root `README.md`); schema `prisma/schema.prisma`; rules `prisma/sql/001_rules.sql` |
| Prototype | `Documents/# Edtech Platform Prototype/` (open `Edtech Prototype.dc.html`) |

## Hard rules (from the user)
- Never edit source docs, DB, Prisma, SQL, Docker without explicit approval.
- Ask before scope / stack / architecture changes; log approvals in `decision.md`.
- No destructive commands without asking. Windows paths.
- Limits: `state.md` ≤ 60 lines, `decision.md` 1 line per decision, others ≤ 150 lines. One fact, one file.
