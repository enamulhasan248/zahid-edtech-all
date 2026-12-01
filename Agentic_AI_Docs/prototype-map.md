# Prototype map — `Documents/# Edtech Platform Prototype/`

## What it is
- A single-file design canvas (`Edtech Prototype.dc.html` + `support.js` runtime, React 18.3.1 via `createElement`, inline styles). **Not** an app: no package.json, no router, no build, no API.
- Brand in prototype: **"Shikhi"** (logo square "S"). Brand assets still "Not started" per Plan §8 → confirm.
- Toolbar: device (390 / 768 / 1280), EN / বাংলা, "Viewing as" role, per-page State picker, Inspector, Coverage check.
- 87 pages: 7 kit (K-01…K-07) + all 80 brief deliverables (W1 31, W2 22, W3 27). `uploads/` holds a copy of the Brief (identical) and a screenshot.

## Files
| File | Size | Holds |
|---|---|---|
| `edu-kit.js` | 39 KB | Helpers, palette `C`, icons `IC`, kit components, mock data, shells `E.sh.{pub,bare,auth,acct,learn,studio,ws,admin}` |
| `edu-kitpages.js` | 20 KB | Kit pages K-01…K-07 + shared page fragments |
| `edu-w1.js` / `edu-w2.js` / `edu-w3.js` | 46 / 25 / 29 KB | Iteration 1 / 2 / 3 page bodies + state variants |
| `_ds/modernist-*/styles.css` | 252 lines | Design-system tokens + component classes |
| `_ds/modernist-*/readme.md` | 81 lines | DS rules (lists files that are NOT present: components/, foundations/, theme.json, templates/) |

## Design tokens (DS `styles.css` `:root`)
| Token | Value |
|---|---|
| `--color-bg` / `--color-surface` / `--color-text` | `#f3f2f2` / `#eae9e9` / `#201e1d` |
| `--color-accent` | `#ec3013` (mono scheme; `accent-2` is a stand-in, treat as same role) |
| Ramps | `--color-neutral-100…900`, `--color-accent-100…900` (OKLCH). Body-size accent text → `accent-700` (#ae1800) |
| `--color-divider` | text @ 40% — strong **2px** rules between sections |
| Fonts | Archivo (heading 800 / body), + Noto Sans Bengali for bn |
| Space | `--space-1..8` = 4, 8, 12, 16, 24, 32 px |
| Radius | **0 everywhere** (`--radius-sm/md/lg: 0`) |
| Shadows | `--shadow-sm/md/lg` |
| Focus | `:focus-visible` 2px accent outline, offset 2px; disabled 45% opacity |
| Icons | Lucide |
| Rules | Flush-left labels (even in buttons), grayscale photos, accent used sparingly |

## Prototype inline palette (`C` in edu-kit.js) — differs from DS
`y #ffe588` · `o #f79d65` · `r #f35252` · `m #5ef2d5` · `b #60b5ff` · ink `#201e1d` · bg `#f3f2f2` · surface `#eae9e9` · muted `#5f5b59` · rule `2px solid #201e1d` · hairline `1px #cfcccb` · error `#b32f2f`.
Status colours (`SC`): mint = Paid/Published/Ready/Active…, yellow = Pending/Processing/On hold…, orange = Unpublished/Expired/Suspended/Duplicate…, red = Failed/Cancelled/Deactivated…, blue = Refunded/Draft/Free. Primary button = `#f35252`.
→ Resolved (D-014): the prototype palette `C` + `SC` is the source; DS mono red `#ec3013` is not used.
→ Contrast risk: `#f35252` bg with dark ink label ≈ OK; white on `#f35252` fails AA for body text. Mint/yellow badges need dark text.

## Kit components (edu-kit.js) → target
| Prototype | Target component (shadcn/Radix + tokens) |
|---|---|
| `btn`, `lk`, `tag`, `st` (status badge), `av`/`avs` (avatar) | Button, Link, Badge, StatusBadge, Avatar |
| `inp`, `field`, `sel`, `chk`, `sw`, `seg`, `rv` (radio) | Input, FormField, Select, Checkbox, Switch, SegmentedControl, RadioGroup |
| `card`, `courseCard`, `thumb`, `rule`, `sec`, `pg` | Card, CourseCard, Thumbnail, Divider, Section, PageContainer |
| `pbar`, `prog` | ProgressBar |
| `banner`, `tabs`, `acc`, `modal`, `skel`, `empty` | Banner, Tabs, Accordion, Dialog, Skeleton, EmptyState |
| `outline`, `KI` (kind icons) | OutlineTree (read-only; studio variant later) |
| `table`, `dtool`, `pager` | DataTable (+ toolbar, pagination) |
| `kpi`, `lineC`/`line`, `bars`, `funnel` | KpiTile, LineChart, BarChart, Funnel (chart lib TBD) |
| `steps`, `crumb`, `sidehead` | Steps, Breadcrumb, SidebarHeader |
| `logo`, `langSw`, `AvMenuC`, `hdr`, `foot`, `prevBar` | Logo, LanguageSwitcher, AvatarMenu, PublicHeader, Footer, PreviewBanner |
| `E.sh.*` shells | Route-group layouts: public, auth (bare), account, learn, studio, workspace, admin |
| `SN` / admin nav arrays | Nav config per shell |

## Mock data (edu-kit.js) — reuse as seed fixtures
- `CRS`: 5 courses (`spoken-english-foundations` EN 1500, `bangla-grammar` BN 1200, `python-for-beginners` EN 2500, `ssc-higher-math` BN 1800, `digital-marketing-basics`), with bn titles, counts (chapters, lessons, videos, PDFs, quizzes), students, progress, status.
- `TCH`: 5 teachers with name + headline. `STU`: 8 student names. `WHO`: demo user per role.
- `OUT`: sample outline (chapter/section/sub-section, video/text/pdf/img/quiz, free, done, current).
- `orders` in edu-w3.js. Emails use `@shikhi.example`, `@email.com`.
Mock shapes are ad hoc (`t`, `tb`, `ch`, `les`) → rewrite to DB-derived types (`db-summary.md`).

## Reuse vs rebuild
| Reuse | Rebuild |
|---|---|
| Visual design, layout per page, state variants, en/bn copy, role-menu variants, tokens, mock values | All code (inline-style `createElement` → TSX + Tailwind + shadcn), routing, data layer, a11y semantics (divs with onClick → buttons/links), charts |

## Gaps / mismatches vs Brief and DB
1. Palette: resolved → prototype palette (D-014).
2. Prototype draws NEW items (teachers directory/profile, reviews, certificate, request restore, contact form, cookie notice, print receipt) — build them (D-015).
3. Teacher **headline**: in prototype and Brief, but `users` has `bio` only, no headline column.
4. **Reviews/ratings**, **restore requests**, **certificate**, **contact form**: no DB tables/endpoints.
5. Quiz types: DB has `TRUE_FALSE` too; Brief/prototype show single + multiple only.
6. shadcn default radius & focus ring must be overridden to DS (radius 0, accent ring).
7. Interactive divs with `onClick` throughout → not keyboard accessible; rebuild semantically.
8. Screenshot `uploads/draw-*.png`: feedback already applied in the prototype (D-021); ignore it.
