# Hosting plan: move to a Hostinger KVM VPS

Status: **R1–R7 done (D-051)**, tested locally; R8, R9 to be decided later.
It replaces the Arch §10 plan (EC2 + RDS) and the current test setup (Vercel + laptop).

## 1. Where we are now
| Part | Current test hosting | Planned before (Arch §10) |
|---|---|---|
| Web (Next.js 16) | Vercel; `next.config.ts` rewrites `/api/v1/*` to `API_ORIGIN` | (not set) |
| API + worker (NestJS) | Laptop, run by `infra/laptop/backend.mjs` behind Cloudflare quick tunnels, which also redeploys Vercel when the tunnel URL changes | EC2 t4g.medium + Caddy |
| MySQL 8.4, Redis 7 | Laptop docker compose | RDS + Redis on EC2 |
| Files (S3) | SeaweedFS on the laptop (R2 can't do presigned POST, D-040) | S3 |
| Email | Mailpit (catches everything, nothing reaches real inboxes) | SES / Resend (Arch §12 Q2) |
| Secrets | `.env` files | SSM (`loadSecrets`, only runs when `SSM_PATH` is set) |
| Backups | none | `db.backup` job → S3 bucket |

`infra/vm/` already has a single-VM compose (MySQL, Redis, SeaweedFS, Mailpit, API, worker, Caddy) that was written for a free VM with the web left on Vercel. Most of this plan builds on that folder.

## 2. Target architecture (one VPS, everything in Docker Compose)
```
                 Internet (80/443 only)
                        │
                     Caddy  (automatic HTTPS, Let's Encrypt)
      ┌─────────────────┼─────────────────────────┐
 example.com/*     example.com/api/v1/*      files.example.com
      │                 │                         │
   web:3000          api:4000                  s3:8333 (SeaweedFS)
 (next start)           │  ▲
                        │  │ revalidate: http://web:3000/api/revalidate
                 worker (same image as api)
                        │
              mysql:3306   redis:6379      (internal network, no published ports)
```
Key choices:
- **Web and API on the same domain.** Caddy sends `/api/v1/*` to the API and everything else to Next.js. The refresh cookie (`SameSite=Lax`, path `/api/v1/auth`) stays first-party, no CORS is needed, and the Vercel rewrite becomes unused (leave `API_ORIGIN` unset; no code change).
- **Files on their own subdomain** (`files.`), because presigned S3 POST URLs are signed for a host. Uploads go browser → Caddy → SeaweedFS, as today.
- **Video stays with an external provider** (Bunny/Cloudflare, Arch §12 Q1, still undecided). Don't serve video from the VPS: bandwidth and disk run out fast.
- **Email goes to a real SMTP provider.** `MAIL_TRANSPORT=smtp` only needs `SMTP_URL`, so any provider with SMTP (Hostinger Mail, Brevo, Resend, SES) works with **no code change**. Don't send straight from the VPS: port 25 is often blocked and mail from a VPS IP lands in spam.
- **Secrets** live in `/opt/shikhi/infra/vm/.env` (`chmod 600`, owned by the deploy user). `SSM_PATH` stays unset, so `loadSecrets` does nothing.
- **Static IP:** a VPS has a fixed IPv4. That settles the SSLCommerz IP-allowlist question parked in D-038.

## 3. Choosing the plan (the client decides)
| Plan (Hostinger KVM) | Fits |
|---|---|
| KVM 1 (1 vCPU / 4 GB) | Staging or demos only. `next build` + MySQL + 2 Node processes is tight; add 4 GB swap. |
| **KVM 2 (2 vCPU / 8 GB / ~100 GB NVMe)** | **Recommended for launch.** Room to build on the server and run all 8 containers. |
| KVM 4 (4 vCPU / 16 GB) | Heavy traffic, or if files/media grow past ~60 GB. |

- Data centre: the one closest to Bangladesh (India/Asia if offered). Check latency from Dhaka before buying.
- OS: **Ubuntu 24.04 LTS** (plain, not a panel template). Plain Docker Engine; skip Coolify/CloudPanel, Compose is already written.
- Turn on Hostinger's automatic weekly backups/snapshots if the plan includes them. They are a second layer only; §6 is the real backup.
- Check each plan's prices and specs on Hostinger at purchase time; the figures above are a guide.

## 4. Changes to the repo (small; each one needs approval because it touches Docker/infra)
| # | File | Change |
|---|---|---|
| R1 | `Dockerfile` | **Done:** targets `api` (default) and `web`. Add a **web** image. Lazy version: same pattern as the API (`pnpm turbo run build --filter=@shikhi/web...`, `CMD next start`). Build args: `NEXT_PUBLIC_API_URL=/api/v1` (relative, works in the browser). Optional later: `output: 'standalone'` for a smaller image. |
| R2 | `infra/vm/docker-compose.yml` | Add a `web` service (`API_INTERNAL_URL=http://api:4000/api/v1`, `REVALIDATE_SECRET`). Move Mailpit behind a `staging` profile so production doesn't run it. Add `healthcheck` for api/web. Add Docker log limits (`logging: json-file, max-size 10m, max-file 5`). MySQL buffer pool from `MYSQL_BUFFER_POOL` (2G on KVM 2). Caddy gets a network alias = `FILES_HOST`, so the API reaches S3 directly inside Docker. No `.next/cache` volume: the cache is rebuilt per deploy, and an old one could outlive its build. **Done.** |
| R3 | `infra/vm/Caddyfile` | **Done.** Main domain: `handle /api/v1/* → api:4000`, everything else → `web:3000`; `www` redirects to the main domain; keep the `files.` block (2 GB body limit). |
| R4 | `infra/vm/.env.example` | **Done.** Same-origin values: `WEB_ORIGIN=API_PUBLIC_URL=https://example.com`, `WEB_REVALIDATE_URL=http://web:3000/api/revalidate`, `TRUST_PROXY=1` (only Caddy in front; `2` if Cloudflare proxies it), `S3_ENDPOINT=https://files.example.com`, real `SMTP_URL`, `MAIL_FROM` on the real domain, `SENTRY_DSN`, `API_DOCS=false` in production. |
| R5 | `infra/vm/seaweedfs-s3.example.json` | **Done.** Was missing: the VM compose mounts `./seaweedfs-s3.json`, but only `infra/local/` has one. Add an example with placeholder keys; the real file is made on the server and is gitignored. |
| R6 | `infra/vm/backup.sh` + cron | **Done** (+ `rclone` service, `rclone.example.conf`, `BACKUP_REMOTE`). Nightly backup and restore steps in §6. No app code change. |
| R7 | admin bootstrap | **Done:** `apps/api/scripts/create-admin.mjs <email> "<Full Name>" [en\|bn]` (temp password printed once, 72 h, change at first login; refuses duplicates). Was: no production way to create the first `PLATFORM_ADMIN` (`seed:demo` is local only). Add a one-off `scripts/create-admin.mjs` (email + generated password, `mustChangePassword`), run once with `docker compose run --rm api`. |
| R8 | retire laptop/Vercel | After cut-over: delete `infra/laptop/backend.mjs` and its scheduled task, take the Vercel project down, delete `apps/api/.env.public`. `next.config.ts` rewrites can stay (they do nothing without `API_ORIGIN`). |
| R9 | CI (optional, later) | GitHub Actions: `pnpm check` on PRs; on `main`, build images, push to GHCR, SSH in and `docker compose pull && up -d`. Until then: build on the server (§7). |

No changes needed to: API/web application code, env schema, Prisma schema/migrations, the payment/video/mail ports.

Local test (2026-12-16, `localhost`/`files.localhost`): images build in ~5 min (api 2.6 GB, web 2.9 GB, full workspace; slim later with `output: 'standalone'` + prune if disk matters). All containers healthy; migrations; `/` → `/en`, http → https, www → apex; `/api/docs` 404; register → refresh cookie → verify email via the worker; avatar presigned POST through Caddy → complete → public 302 image; API → web revalidate 200, wrong secret 404.

## 5. Server setup (once)
1. Buy the plan, pick Ubuntu 24.04, add an SSH key in hPanel.
2. Hardening: make a `deploy` user with sudo and docker group; turn off SSH password and root login; `ufw allow 22,80,443`, plus the same rules in Hostinger's firewall; `fail2ban`; `unattended-upgrades`; timezone UTC (the DB stores UTC).
3. 4 GB swap file (protects `next build` from running out of memory).
4. Install Docker Engine + compose plugin from Docker's apt repo. Docker skips ufw for published ports, which is fine here because only Caddy publishes 80/443 and Mailpit binds 127.0.0.1.
5. DNS at the domain registrar: `A example.com`, `A www`, `A files` → VPS IP. If Cloudflare is used, `files` must be **DNS-only (grey cloud)**: the free plan caps uploads at 100 MB.
6. `git clone` to `/opt/shikhi` with a read-only deploy key; create `infra/vm/.env` and `infra/vm/seaweedfs-s3.json` (secrets: `openssl rand -hex 32`).

## 6. Backups and restore (R6 done; must be set up before go-live)
The in-app `db.backup` job stays off (`BACKUP_BUCKET` empty): its image has no `mysqldump` (Debian's MariaDB client fails on `--set-gtid-purged`) and it would upload to the same VPS. `infra/vm/backup.sh` runs from host cron instead:
1. `mysqldump` inside the mysql container (same flags as `dumpArgs()`) → `backups/<db>-<time>.sql.gz`, gzip-checked; 7 days kept locally.
2. Off-site via the `rclone` compose service (`tools` profile): `db/daily/` kept 30 days, the 1st of each month in `db/monthly/` kept a year.
3. Media: SeaweedFS bucket mirrored to `media/`; files deleted or replaced since the last run go to `media-deleted/<date>/` for 30 days.
4. Writes `ops:last-backup` to Redis (admin jobs page). Prune errors (e.g. a folder not created yet) are logged and ignored; anything else stops the script with a non-zero exit.

Setup on the VPS: create the off-site bucket + a key limited to it → `cp rclone.example.conf rclone/rclone.conf`, fill in `[offsite]` → `BACKUP_REMOTE=offsite:<bucket>` in `.env` → run `./backup.sh` once by hand → cron line from the script header (`0 20 * * *` UTC = 02:00 Dhaka).

Restore (tested 2026-12-16: tables, views, triggers, routines, migrations, rows and collations identical; triggers fire):
```
cd /opt/shikhi/infra/vm
docker compose run --rm -T -v "$PWD/backups:/dl" rclone copy offsite:<bucket>/db/daily/<file>.sql.gz /dl   # skip if backups/<file> is still local
docker compose stop api worker
docker compose exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot -e "CREATE DATABASE edtech_restore CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"'
gunzip -c backups/<file>.sql.gz | docker compose exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" exec mysql -uroot edtech_restore'
# check it, then point DATABASE_URL at edtech_restore (or rename) and: docker compose up -d
# media: docker compose run --rm -T rclone sync offsite:<bucket>/media media:<S3_BUCKET>
```
Before launch, do one restore on the VPS itself and log in against it.

## 7. Deploy procedure
First deploy:
```
cd /opt/shikhi/infra/vm
docker compose build                                   # api/worker + web images
docker compose up -d mysql redis s3 --wait
docker compose run --rm api sh -c "cd /app/packages/db && node tools/setup-db.mjs"   # create DB + migrate deploy + collation fix
docker compose run --rm api node scripts/create-admin.mjs <email> "<Full Name>"      # prints a temp password once
docker compose up -d
```
Each release: `git pull` → `docker compose build` → run `setup-db.mjs` again (it only applies new migrations) → `docker compose up -d`. Rollback: `git checkout <previous tag>` and do the same. Migrations are forward-only, so take a backup (§6) before any release that has a migration.

## 8. Moving data (only if the laptop data should be kept)
Probably not: it is demo/QA data. If the client wants it: `mysqldump` from the laptop DB → restore on the VPS before running `setup-db.mjs`; `rclone sync` the SeaweedFS bucket across. Otherwise start clean and create real teachers/courses.

## 9. Go-live checklist
- [ ] HTTPS certificates issued for all three hostnames; `http` redirects to `https`.
- [ ] Register, verify email (real inbox, not spam: SPF/DKIM/DMARC set for the sending domain), log in, refresh after 15 min, log out.
- [ ] Teacher uploads a PDF and an image (presigned POST to `files.`); the student opens them; thumbnails show on ISR pages (D-043).
- [ ] Publishing a course updates the public page (revalidate call from API to web works).
- [ ] Worker running: emails sent, analytics rollups at :05, outbox drained (admin monitoring page).
- [ ] Payment: see blocker B1.
- [ ] Backup ran and one restore was tested (§6).
- [ ] Uptime check on `https://<domain>/healthz` and the home page (UptimeRobot or similar); Sentry DSN set for errors.
- [ ] Playwright QA suite run against the production URL (`apps/web/e2e`).

## 10. Blockers and open questions for the client
| ID | Item |
|---|---|
| B1 | **Payments.** The stub gateway is turned off when `NODE_ENV=production` (`gateway.controller.ts`), and the SSLCommerz adapter isn't built yet (D-038). Until it is, the VPS runs as UAT with `NODE_ENV=development`. Going live needs SSLCommerz credentials, the adapter, and the VPS IP on their allowlist. |
| B2 | **Video provider** (Bunny or Cloudflare): pick one, then build the `VideoProvider` adapter. Currently `stub`. |
| B3 | **Domain** and the email-sending provider (SMTP credentials, DNS records). |
| B4 | Plan size (§3) and data-centre location. |
| B5 | Staging: a second KVM 1, or just production plus local dev? (Recommendation: KVM 1 staging once real payments are in.) |
| B6 | Off-site backup storage account (B2/R2/S3). |

## 11. Docs to update after approval
`decision.md` (D-051), `architecture.md` Environments table, `state.md`, `backlog.md` (BE-6.2 becomes "Hostinger KVM artifacts" = R1–R7). Arch §10 in `Documents/` only with the client's sign-off (source docs win).

## 12. Order of work
1. Client answers B3–B6 → approve this plan (D-051).
2. R1–R5, R7 on a branch; test the whole stack on a local Linux VM or WSL with `infra/vm` compose.
3. Buy the VPS, do §5, first deploy (§7), R6 backups + restore test.
4. Go-live checklist (§9) in UAT mode → client UAT.
5. After B1/B2: switch to `NODE_ENV=production`, `PAYMENT_GATEWAY=sslcommerz`, announce.
6. R8: retire the laptop and Vercel setup.
