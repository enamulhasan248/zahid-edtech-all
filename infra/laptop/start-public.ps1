# Serve the backend from this laptop for testing: local Docker services + API + worker,
# reachable over HTTPS through two Cloudflare quick tunnels (no account, no card).
#
#   .\infra\laptop\start-public.ps1 -WebUrl https://<your-project>.vercel.app   # first run (URL is remembered)
#   .\infra\laptop\start-public.ps1 -Seed                                       # also load demo data + create the bucket
#
# Tunnel URLs change on every run: copy the printed values into Vercel and redeploy. Ctrl+C stops everything.
param([string]$WebUrl, [switch]$Seed)
$ErrorActionPreference = 'Stop'
$port = 4100 # not 4000, so `pnpm dev` can run at the same time

$root = (Resolve-Path "$PSScriptRoot\..\..").Path
$api = Join-Path $root 'apps\api'
$envFile = Join-Path $api '.env.public'
$logs = Join-Path $root '.tmp\public' # .tmp/ is gitignored
New-Item -ItemType Directory -Force $logs | Out-Null

if (-not (Get-Command cloudflared -ErrorAction SilentlyContinue)) {
  throw 'cloudflared not found. Run: winget install Cloudflare.cloudflared  (then open a new terminal)'
}
if (-not $WebUrl -and (Test-Path $envFile)) {
  $m = Select-String -Path $envFile -Pattern '^WEB_ORIGIN=(.+)$' | Select-Object -First 1
  if ($m) { $WebUrl = $m.Matches[0].Groups[1].Value }
}
if (-not $WebUrl) { throw 'First run: pass -WebUrl https://<your-project>.vercel.app' }
$WebUrl = $WebUrl.TrimEnd('/')

# PS 5.1 turns any stderr line of a native command into a fatal error under 'Stop' (docker logs progress there);
# native commands are checked with $LASTEXITCODE instead.
$ErrorActionPreference = 'Continue'
Push-Location $root
try {
  docker compose up -d --wait
  if ($LASTEXITCODE) { throw 'docker compose up failed (is Docker Desktop running?)' }
  pnpm turbo run build --filter=@shikhi/api...
  if ($LASTEXITCODE) { throw 'API build failed' }
} finally { Pop-Location }
$ErrorActionPreference = 'Stop'

$procs = @()
function Start-Tunnel([int]$Port, [string]$Name) {
  $log = Join-Path $logs "$Name-tunnel.log"
  Remove-Item $log -ErrorAction SilentlyContinue
  $p = Start-Process cloudflared -ArgumentList 'tunnel', '--url', "http://localhost:$Port" `
    -RedirectStandardError $log -RedirectStandardOutput "$log.out" -NoNewWindow -PassThru
  $script:procs += $p
  for ($i = 0; $i -lt 60 -and -not $p.HasExited; $i++) {
    Start-Sleep -Seconds 1
    $m = Select-String -Path $log -Pattern 'https://[a-z0-9]+(-[a-z0-9]+)+\.trycloudflare\.com' -ErrorAction SilentlyContinue |
      Select-Object -First 1
    if ($m) { return $m.Matches[0].Value }
  }
  throw "The $Name tunnel did not start; see $log"
}

try {
  $apiUrl = Start-Tunnel $port 'api'
  $filesUrl = Start-Tunnel 8333 'files'

  # Only what differs from apps/api/.env (which still fills in the rest). ASCII: Node's env parser chokes on a BOM.
  @"
WEB_ORIGIN=$WebUrl
WEB_REVALIDATE_URL=$WebUrl/api/revalidate
API_PUBLIC_URL=$apiUrl
S3_ENDPOINT=$filesUrl
TRUST_PROXY=2
PORT=$port
"@ | Set-Content -Encoding ascii $envFile

  foreach ($entry in 'main', 'worker') {
    $script:procs += Start-Process node -ArgumentList '--env-file=.env.public', "dist/$entry.js" -WorkingDirectory $api `
      -RedirectStandardOutput "$logs\$entry.log" -RedirectStandardError "$logs\$entry.err.log" -NoNewWindow -PassThru
  }

  $ready = $false
  for ($i = 0; $i -lt 60 -and -not $ready; $i++) {
    Start-Sleep -Seconds 1
    try { $ready = (Invoke-WebRequest "http://localhost:$port/readyz" -UseBasicParsing -TimeoutSec 2).StatusCode -eq 200 } catch {}
  }
  if (-not $ready) { throw "API did not become ready; see $logs\main.err.log" }

  if ($Seed) {
    Push-Location $api
    $ErrorActionPreference = 'Continue'
    # The seed doesn't read .env itself (unlike main/worker); the later file wins.
    try { node --env-file=.env --env-file=.env.public scripts/seed-demo.mjs } finally { Pop-Location; $ErrorActionPreference = 'Stop' }
    if ($LASTEXITCODE) { throw 'Demo seed failed (see output above)' }
  }

  Write-Host ''
  Write-Host 'Backend is public. Set these in Vercel (Project > Settings > Environment Variables), then Redeploy:' -ForegroundColor Green
  Write-Host "  API_ORIGIN       = $apiUrl"
  Write-Host "  API_INTERNAL_URL = $apiUrl/api/v1"
  Write-Host "  Check: $apiUrl/readyz"
  Write-Host "Logs: $logs     Ctrl+C to stop."

  while (-not ($procs | Where-Object HasExited)) { Start-Sleep -Seconds 2 }
  Write-Warning "A process stopped; see logs in $logs"
} finally {
  $procs | Where-Object { -not $_.HasExited } | ForEach-Object { Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue }
  Write-Host 'Stopped API, worker and tunnels (Docker services keep running; docker compose stop to stop them).'
}
