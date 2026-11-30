import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { defineConfig } from "@playwright/test";

/**
 * Browser gates for an MV3 extension + Workers API — VERBATIM stack template (DR-059), installed at
 * the repository root as playwright.config.ts. One serialized run: the e2e extension build is made
 * first (once per invocation, by verify.sh or here when missing), `wrangler dev` serves the API on a
 * fresh throwaway state, and every spec loads the built extension into a fresh Chromium profile.
 * Desktop only (responsive.spec.ts declares it); no hydration gate (no server-rendered forms).
 */
const RUNTIME = ".pandacorp/run/e2e-api.json";
if (!existsSync(RUNTIME))
  execFileSync("node", ["e2e/ext-server.mjs", "build"], { stdio: "inherit" });
const { port } = JSON.parse(readFileSync(RUNTIME, "utf8")) as { port: number };

export default defineConfig({
  testDir: "./e2e",
  testMatch: /.*\.spec\.ts$/,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  forbidOnly: true,
  timeout: 60_000,
  use: { viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, trace: "retain-on-failure" },
  webServer: {
    command: "node e2e/ext-server.mjs serve",
    port,
    reuseExistingServer: false,
    timeout: 120_000,
    stdout: "pipe",
    stderr: "pipe",
  },
});
