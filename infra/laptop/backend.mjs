// Runs this laptop as the project's backend: Docker services, API (:4100), worker, and two Cloudflare quick
// tunnels (API and file storage). Restarts anything that stops. Quick-tunnel addresses change on every start,
// so when the API address changes it points Vercel at it (API_ORIGIN / API_INTERNAL_URL) and redeploys.
//
//   node infra/laptop/backend.mjs          (started at Windows logon by the "Shikhi backend" scheduled task)
//
// Settings that differ from apps/api/.env live in apps/api/.env.public (DATABASE_URL, REDIS_URL, WEB_ORIGIN…);
// this script rewrites only API_PUBLIC_URL and S3_ENDPOINT there. Vercel access needs a token in
// .tmp/vercel-token (one line, gitignored); without it the new address is only written to .tmp/public/address.txt.
//
// Mailpit is published too, behind a password: a local proxy on :8026 asks for the user/password stored in
// .tmp/mailpit-auth.txt ("user:password", generated on first run) and forwards to Mailpit on :8025. Local tools
// keep using :8025 without a password; the public link is in .tmp/public/address.txt.
import { spawn, execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const API_DIR = path.join(ROOT, "apps/api");
const ENV_FILE = path.join(API_DIR, ".env.public");
const LOGS = path.join(ROOT, ".tmp/public");
const TOKEN_FILE = path.join(ROOT, ".tmp/vercel-token");
const VERCEL_PROJECT = "shikhi-edtech-frontend-3myc";
const VERCEL_TEAM = "enamul-hasans-projects";
const PORT = 4100;
const MAIL_AUTH_FILE = path.join(ROOT, ".tmp/mailpit-auth.txt");
const MAILPIT = 8025;
const MAIL_PROXY = 8026;
fs.mkdirSync(LOGS, { recursive: true });

const log = (...a) => {
  const line = `${new Date().toISOString()} ${a.join(" ")}`;
  console.log(line);
  fs.appendFileSync(path.join(LOGS, "backend.log"), line + "\n");
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- Docker services (Docker Desktop may still be starting right after logon) ----
async function dockerUp() {
  for (let i = 0; ; i++) {
    try {
      execFileSync("docker", ["compose", "up", "-d", "--wait"], {
        cwd: ROOT,
        stdio: "ignore",
      });
      return log("docker services up");
    } catch {
      if (i === 60)
        throw new Error(
          "docker compose up kept failing for 10 minutes (is Docker Desktop running?)",
        );
      await sleep(10_000);
    }
  }
}

// ---- Tunnels ----
function startTunnel(name, port, onUrl) {
  const out = fs.openSync(path.join(LOGS, `${name}-tunnel.log`), "w");
  const p = spawn(
    "cloudflared",
    ["tunnel", "--url", `http://localhost:${port}`],
    { stdio: ["ignore", out, "pipe"] },
  );
  let found = false;
  p.stderr.on("data", (d) => {
    fs.writeSync(out, d);
    const m =
      !found && String(d).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
    if (m) ((found = true), onUrl(m[0]));
  });
  return p;
}

// ---- .env.public ----
function writeEnv(apiUrl, filesUrl) {
  const keep = fs.existsSync(ENV_FILE)
    ? fs
        .readFileSync(ENV_FILE, "utf8")
        .split(/\r?\n/)
        .filter((l) => l && !/^(API_PUBLIC_URL|S3_ENDPOINT|PORT)=/.test(l))
    : [];
  fs.writeFileSync(
    ENV_FILE,
    [
      ...keep,
      `API_PUBLIC_URL=${apiUrl}`,
      `S3_ENDPOINT=${filesUrl}`,
      `PORT=${PORT}`,
    ].join("\n") + "\n",
  );
}

// ---- API + worker ----
const procs = {};
function startNode(name, entry) {
  const out = fs.openSync(path.join(LOGS, `${name}.log`), "a");
  const err = fs.openSync(path.join(LOGS, `${name}.err.log`), "a");
  const p = spawn(process.execPath, ["--env-file=.env.public", entry], {
    cwd: API_DIR,
    stdio: ["ignore", out, err],
  });
  procs[name] = p;
  p.on("exit", (code) => {
    if (procs[name] !== p) return; // replaced on purpose
    log(`${name} exited (${code}); restarting in 5 s`);
    setTimeout(() => startNode(name, entry), 5000);
  });
}
function restartNode() {
  for (const [name, entry] of [
    ["main", "dist/main.js"],
    ["worker", "dist/worker.js"],
  ]) {
    const old = procs[name];
    procs[name] = null;
    old?.kill();
    startNode(name, entry);
  }
}
async function waitReady() {
  for (let i = 0; i < 90; i++) {
    try {
      if ((await fetch(`http://localhost:${PORT}/readyz`)).ok) return true;
    } catch {}
    await sleep(2000);
  }
  return false;
}

// ---- Mailpit behind a password ----
function mailCredentials() {
  if (!fs.existsSync(MAIL_AUTH_FILE))
    fs.writeFileSync(
      MAIL_AUTH_FILE,
      `shikhi:${crypto.randomBytes(12).toString("base64url")}\n`,
    );
  return fs.readFileSync(MAIL_AUTH_FILE, "utf8").trim();
}
function startMailProxy() {
  const expected = Buffer.from(
    `Basic ${Buffer.from(mailCredentials()).toString("base64")}`,
  );
  const allowed = (req) => {
    const got = Buffer.from(req.headers.authorization ?? "");
    return (
      got.length === expected.length && crypto.timingSafeEqual(got, expected)
    );
  };
  const deny = 'Basic realm="Shikhi mail", charset="UTF-8"';
  const server = http.createServer((req, res) => {
    if (!allowed(req)) {
      res.writeHead(401, {
        "www-authenticate": deny,
        "content-type": "text/plain",
      });
      return res.end("Login required");
    }
    const { authorization, ...headers } = req.headers;
    const up = http.request(
      {
        host: "127.0.0.1",
        port: MAILPIT,
        path: req.url,
        method: req.method,
        headers,
      },
      (r) => (res.writeHead(r.statusCode ?? 502, r.headers), r.pipe(res)),
    );
    up.on("error", () =>
      res.headersSent
        ? res.destroy()
        : (res.writeHead(502), res.end("Mailpit is not running")),
    );
    req.pipe(up);
  });
  // Live updates in the Mailpit UI use a websocket: pass the upgrade through after the same check.
  server.on("upgrade", (req, socket, head) => {
    if (!allowed(req))
      return socket.end(
        `HTTP/1.1 401 Unauthorized\r\nWWW-Authenticate: ${deny}\r\n\r\n`,
      );
    const up = net.connect(MAILPIT, "127.0.0.1", () => {
      const lines = [`${req.method} ${req.url} HTTP/1.1`];
      for (let i = 0; i < req.rawHeaders.length; i += 2)
        if (req.rawHeaders[i].toLowerCase() !== "authorization")
          lines.push(`${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}`);
      up.write(lines.join("\r\n") + "\r\n\r\n");
      up.write(head);
      socket.pipe(up).pipe(socket);
    });
    up.on("error", () => socket.destroy());
    socket.on("error", () => up.destroy());
  });
  server.listen(MAIL_PROXY, "127.0.0.1", () =>
    log(`mail proxy on :${MAIL_PROXY} (password in .tmp/mailpit-auth.txt)`),
  );
}

// ---- Public addresses (for you) ----
function writeAddresses() {
  fs.writeFileSync(
    path.join(LOGS, "address.txt"),
    [
      apiUrl && `API_ORIGIN=${apiUrl}`,
      apiUrl && `API_INTERNAL_URL=${apiUrl}/api/v1`,
      mailUrl &&
        `MAILPIT=${mailUrl}   (user and password: .tmp/mailpit-auth.txt)`,
    ]
      .filter(Boolean)
      .join("\n") + "\n",
  );
}

// ---- Vercel ----
async function updateVercel(apiUrl) {
  if (!fs.existsSync(TOKEN_FILE))
    return log(
      "no .tmp/vercel-token: set Vercel by hand, see .tmp/public/address.txt",
    );
  const token = fs.readFileSync(TOKEN_FILE, "utf8").trim();
  const v = async (method, p, body) => {
    const r = await fetch(
      `https://api.vercel.com${p}${p.includes("?") ? "&" : "?"}slug=${VERCEL_TEAM}`,
      {
        method,
        headers: {
          authorization: `Bearer ${token}`,
          "content-type": "application/json",
        },
        body: body && JSON.stringify(body),
      },
    );
    const j = await r.json().catch(() => ({}));
    if (!r.ok)
      throw new Error(
        `Vercel ${method} ${p}: ${r.status} ${JSON.stringify(j).slice(0, 300)}`,
      );
    return j;
  };
  const project = await v("GET", `/v9/projects/${VERCEL_PROJECT}`);
  const vars = [
    ["API_ORIGIN", apiUrl],
    ["API_INTERNAL_URL", `${apiUrl}/api/v1`],
  ];
  await v(
    "POST",
    `/v10/projects/${project.id}/env?upsert=true`,
    vars.map(([key, value]) => ({
      key,
      value,
      type: "encrypted",
      target: ["production", "preview"],
    })),
  );
  const { deployments } = await v(
    "GET",
    `/v6/deployments?projectId=${project.id}&target=production&limit=1`,
  );
  const d = await v("POST", "/v13/deployments", {
    name: project.name,
    deploymentId: deployments[0].uid,
    target: "production",
  });
  log(`Vercel updated to ${apiUrl}; redeploying (${d.url})`);
}

// ---- main ----
log("starting backend");
await dockerUp();
execFileSync("pnpm", ["turbo", "run", "build", "--filter=@shikhi/api..."], {
  cwd: ROOT,
  stdio: "ignore",
  shell: true,
});
log("api built");

let apiUrl = "",
  filesUrl = "",
  mailUrl = "",
  started = false,
  vercelUrl = "",
  busy = Promise.resolve();
// Serialised: both tunnels report at about the same time.
const tunnelUp = () => (busy = busy.then(bringUp));
const bringUp = async () => {
  if (!apiUrl || !filesUrl) return;
  writeEnv(apiUrl, filesUrl);
  writeAddresses();
  restartNode();
  if (!(await waitReady()))
    return log("API not ready after 3 minutes; see .tmp/public/main.err.log");
  log(`backend ready: ${apiUrl}  files: ${filesUrl}`);
  started = true;
  if (apiUrl === vercelUrl) return; // only the files address changed
  await updateVercel(apiUrl)
    .then(() => (vercelUrl = apiUrl))
    .catch((e) => log("Vercel update failed:", e.message));
};
const keepTunnel = (name, port, onUrl) => {
  const p = startTunnel(name, port, onUrl);
  p.on("exit", (code) => {
    log(`${name} tunnel exited (${code}); restarting in 5 s`);
    setTimeout(() => keepTunnel(name, port, onUrl), 5000);
  });
};
keepTunnel("api", PORT, (u) => ((apiUrl = u), tunnelUp()));
keepTunnel("files", 8333, (u) => ((filesUrl = u), tunnelUp()));
startMailProxy();
keepTunnel(
  "mail",
  MAIL_PROXY,
  (u) => ((mailUrl = u), writeAddresses(), log(`mailpit online: ${u}`)),
);

// A dead quick tunnel can keep its process alive: check the public address every 5 minutes.
setInterval(async () => {
  if (!started) return;
  // Token added later, or an earlier Vercel call failed: try again.
  if (apiUrl !== vercelUrl && fs.existsSync(TOKEN_FILE))
    await updateVercel(apiUrl)
      .then(() => (vercelUrl = apiUrl))
      .catch((e) => log("Vercel update failed:", e.message));
  try {
    if (
      (await fetch(`${apiUrl}/readyz`, { signal: AbortSignal.timeout(20_000) }))
        .ok
    )
      return;
  } catch {}
  log("public address not answering; tunnels will be restarted");
  execFileSync("taskkill", ["/F", "/IM", "cloudflared.exe"], {
    stdio: "ignore",
  });
}, 5 * 60_000);
