// Browser-gate servers for an extension + Workers API (stack-b-workers-extension). VERBATIM stack
// template (DR-059) — replaces stack A's prod-server.mjs. Two commands:
//
//   node e2e/ext-server.mjs build   picks a free loopback port for the API, records it in
//                                   .pandacorp/run/e2e-api.json, builds the extension with
//                                   `wxt build --mode e2e` (WXT_API_ORIGIN=http://127.0.0.1:<port>),
//                                   output packages/extension/.output/chrome-mv3-e2e, and runs the
//                                   API package's `build:site` script when present (static pages).
//   node e2e/ext-server.mjs serve   (Playwright webServer) creates a FRESH throwaway Wrangler state
//                                   directory OUTSIDE the repository, applies every D1 migration to
//                                   it, loads e2e/fixtures/seed.sql when present, then runs
//                                   `wrangler dev` on that port. The state directory is deleted when
//                                   the server stops; tests never see a persisted .wrangler/state.
//
// The built extension is loaded by e2e/_extension.ts; host pages are served from fixtures by its
// router, never from the live store.
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import net from "node:net";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const RUN = resolve(".pandacorp/run");
const PORT_FILE = join(RUN, "e2e-api.json");
const API = resolve("packages/api");
const SEED = resolve("e2e/fixtures/seed.sql");

/** Strips // and /* *\/ comments and trailing commas from a wrangler.jsonc document. */
function readJsonc(path) {
  const text = readFileSync(path, "utf8")
    .replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (_m, str) => str ?? "")
    .replace(/,(\s*[}\]])/g, "$1");
  return JSON.parse(text);
}

function wranglerConfig() {
  for (const name of ["wrangler.jsonc", "wrangler.json"]) {
    const path = join(API, name);
    if (existsSync(path)) return readJsonc(path);
  }
  throw new Error(
    "packages/api/wrangler.jsonc (or wrangler.json) is required for the browser gates",
  );
}

async function freePort() {
  const server = net.createServer();
  await new Promise((ok, ko) => {
    server.once("error", ko);
    server.listen(0, "127.0.0.1", ok);
  });
  const { port } = server.address();
  await new Promise((ok) => server.close(ok));
  return port;
}

async function build() {
  mkdirSync(RUN, { recursive: true });
  const port = await freePort();
  const origin = `http://127.0.0.1:${port}`;
  execFileSync("pnpm", ["--filter", "extension", "exec", "wxt", "build", "--mode", "e2e"], {
    stdio: "inherit",
    env: { ...process.env, WXT_API_ORIGIN: origin },
  });
  // Worker static assets (public pages) are built by the API package's optional `build:site` script.
  execFileSync("pnpm", ["--filter", "api", "run", "--if-present", "build:site"], {
    stdio: "inherit",
  });
  const extensionPath = resolve("packages/extension/.output/chrome-mv3-e2e");
  if (!existsSync(join(extensionPath, "manifest.json"))) {
    throw new Error(`wxt build --mode e2e did not produce ${extensionPath}/manifest.json`);
  }
  writeFileSync(PORT_FILE, `${JSON.stringify({ port, origin, extensionPath })}\n`);
  console.log(`e2e build ready: extension ${extensionPath}, API ${origin}`);
}

function wrangler(args, options = {}) {
  return execFileSync("pnpm", ["--filter", "api", "exec", "wrangler", ...args], {
    stdio: "inherit",
    ...options,
  });
}

async function serve() {
  if (!existsSync(PORT_FILE)) throw new Error("run `node e2e/ext-server.mjs build` first");
  const { port } = JSON.parse(readFileSync(PORT_FILE, "utf8"));
  const state = mkdtempSync(join(tmpdir(), "pandacorp-wrangler-"));
  if (state.startsWith(resolve(".")))
    throw new Error("throwaway Wrangler state must live outside the repository");
  const cleanup = () => rmSync(state, { recursive: true, force: true });
  process.on("exit", cleanup);
  const config = wranglerConfig();
  const databases = config.d1_databases ?? [];
  for (const db of databases) {
    wrangler(["d1", "migrations", "apply", db.binding, "--local", "--persist-to", state], {
      env: { ...process.env, CI: "1" },
    });
  }
  if (existsSync(SEED)) {
    if (databases.length !== 1)
      throw new Error("e2e/fixtures/seed.sql needs exactly one D1 binding");
    wrangler([
      "d1",
      "execute",
      databases[0].binding,
      "--local",
      "--persist-to",
      state,
      "--file",
      SEED,
    ]);
  }
  const child = spawn(
    "pnpm",
    [
      "--filter",
      "api",
      "exec",
      "wrangler",
      "dev",
      "--local",
      "--ip",
      "127.0.0.1",
      "--port",
      String(port),
      "--persist-to",
      state,
    ],
    { stdio: "inherit", env: { ...process.env, CI: "1" } },
  );
  const stop = () => {
    child.kill("SIGTERM");
  };
  process.on("SIGTERM", stop);
  process.on("SIGINT", stop);
  child.on("exit", (code) => {
    cleanup();
    process.exit(code ?? 0);
  });
}

const command = process.argv[2];
if (command === "build") await build();
else if (command === "serve") await serve();
else {
  console.error("usage: node e2e/ext-server.mjs build|serve");
  process.exit(2);
}
