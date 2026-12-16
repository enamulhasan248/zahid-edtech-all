#!/usr/bin/env bash
# Nightly backup (plan R6): MySQL dump + SeaweedFS media → off-site storage via rclone.
#   cron (server clock is UTC; 20:00 UTC = 02:00 Dhaka):
#   0 20 * * * /opt/shikhi/infra/vm/backup.sh >> /opt/shikhi/infra/vm/backups/backup.log 2>&1
# Off-site target: BACKUP_REMOTE in .env (e.g. offsite:shikhi-backups), remote defined in rclone/rclone.conf
# (copy rclone.example.conf). Empty BACKUP_REMOTE = local dumps only, with a warning.
# Restore steps: Agentic_AI_Docs/hostinger-kvm-plan.md §6.
set -euo pipefail
cd "$(dirname "$0")"

# Read single keys from .env; don't source it (values such as MAIL_FROM contain spaces and <>).
env_get() { grep -E "^$1=" .env | tail -1 | cut -d= -f2-; }
DB_URL=$(env_get DATABASE_URL)
DB=${DB_URL##*/}; DB=${DB%%\?*}
BUCKET=$(env_get S3_BUCKET)
REMOTE=$(env_get BACKUP_REMOTE || true)
KEEP_LOCAL_DAYS=7 KEEP_DAILY_DAYS=30 KEEP_MONTHLY_DAYS=365

mkdir -p backups
exec 9>backups/.lock
flock -n 9 || { echo "$(date -u +%FT%TZ) another backup is running; exit"; exit 1; }
log() { echo "$(date -u +%FT%TZ) $*"; }
rclone() { docker compose run --rm -T rclone "$@"; }

# 1. Dump: same flags as dumpArgs() in ops.service.ts; the password stays inside the mysql container.
NAME="$DB-$(date -u +%Y%m%d-%H%M%S).sql.gz"
log "dump $DB → backups/$NAME"
docker compose exec -T mysql sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" exec mysqldump -uroot \
  --single-transaction --quick --routines --triggers --events --set-gtid-purged=OFF --no-tablespaces "$1"' _ "$DB" \
  | gzip > "backups/$NAME.part"
gzip -t "backups/$NAME.part"
mv "backups/$NAME.part" "backups/$NAME"
find backups -name '*.sql.gz' -mtime +"$KEEP_LOCAL_DAYS" -delete

if [ -z "$REMOTE" ]; then
  log "WARNING: BACKUP_REMOTE is empty: the dump is only on this server"
  KEY="backups/$NAME"
else
  # 2. Off-site: dailies kept 30 days, the 1st of each month kept a year.
  KEY="db/daily/$NAME"
  rclone copyto "/backups/$NAME" "$REMOTE/$KEY"
  [ "$(date -u +%d)" = 01 ] && rclone copyto "/backups/$NAME" "$REMOTE/db/monthly/$NAME"
  # Pruning can fail on a folder that doesn't exist yet: log it, the copy above already succeeded.
  prune() { rclone --retries 1 "$@" || log "prune failed (ignored): $*"; }
  prune delete --min-age "${KEEP_DAILY_DAYS}d" "$REMOTE/db/daily"
  prune delete --min-age "${KEEP_MONTHLY_DAYS}d" "$REMOTE/db/monthly"
  log "db → $REMOTE/$KEY"

  # 3. Media mirror; files deleted or replaced since last night move to media-deleted/<date> for 30 days.
  rclone sync "media:$BUCKET" "$REMOTE/media" --backup-dir "$REMOTE/media-deleted/$(date -u +%F)"
  prune delete --min-age "${KEEP_DAILY_DAYS}d" "$REMOTE/media-deleted"
  prune rmdirs --leave-root "$REMOTE/media-deleted"
  log "media → $REMOTE/media"
fi

# 4. Shown on the admin jobs page, same shape as the in-app db.backup job.
docker compose exec -T redis redis-cli set ops:last-backup \
  "{\"at\":\"$(date -u +%FT%TZ)\",\"bucket\":\"${REMOTE:-local}\",\"key\":\"$KEY\"}" > /dev/null
log "done"
