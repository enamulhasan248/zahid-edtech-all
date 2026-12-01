# Agentic AI Docs — index

Condensed context for AI sessions. Source docs live in `Documents/` and win on any conflict.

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
| `db-summary.md` | Entities, key fields, enums, relations | Writing types, mocks, API contracts |
| `conventions.md` | Code standards, commits, definition of done | Writing or reviewing code |
| `backlog.md` | Frontend tasks in build order with status | Picking the next task |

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
