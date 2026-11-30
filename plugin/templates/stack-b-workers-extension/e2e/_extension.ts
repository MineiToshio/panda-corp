import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  type BrowserContext,
  test as base,
  type ConsoleMessage,
  chromium,
  type Page,
} from "@playwright/test";
import { HOST_PAGES } from "./routes";

/**
 * Extension browser-gate fixtures (stack-b-workers-extension). VERBATIM stack template (DR-059).
 * Each test gets a FRESH persistent Chromium profile with the e2e build of the extension loaded
 * (`node e2e/ext-server.mjs build`), a host-page router that serves every declared store page from
 * a local fixture and aborts every other external request (no live store access, ever), and a
 * collector of console errors, page errors and blocked requests that the gates assert empty.
 */

/** The e2e build/serve contract written by `node e2e/ext-server.mjs build`. */
export interface E2eRuntime {
  port: number;
  origin: string;
  extensionPath: string;
}

/** Reads the e2e runtime record; fail-closed when the build step did not run. */
export function e2eRuntime(): E2eRuntime {
  const file = resolve(".pandacorp/run/e2e-api.json");
  try {
    return JSON.parse(readFileSync(file, "utf8")) as E2eRuntime;
  } catch {
    throw new Error(
      `${file} missing — run \`node e2e/ext-server.mjs build\` before the browser gates`,
    );
  }
}

/** Problems observed during one test; the gates assert every list is empty. */
export interface Observed {
  consoleErrors: string[];
  blockedRequests: string[];
}

interface Fixtures {
  context: BrowserContext;
  extensionId: string;
  observed: Observed;
}

function recordConsole(observed: Observed, where: string) {
  return (message: ConsoleMessage) => {
    if (message.type() === "error")
      observed.consoleErrors.push(`${where}: ${message.text()} @ ${message.location().url}`);
  };
}

/** Playwright `test` with the extension fixtures (fresh profile, fixture router, error collector). */
export const test = base.extend<Fixtures>({
  // biome-ignore lint/correctness/noEmptyPattern: Playwright fixtures must destructure their dependencies.
  observed: async ({}, use) => {
    await use({ consoleErrors: [], blockedRequests: [] });
  },
  context: async ({ observed }, use) => {
    const runtime = e2eRuntime();
    const context = await chromium.launchPersistentContext("", {
      channel: "chromium",
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: 1,
      args: [
        `--disable-extensions-except=${runtime.extensionPath}`,
        `--load-extension=${runtime.extensionPath}`,
      ],
    });
    const fixtures = new Map(HOST_PAGES.map((p) => [stripHash(p.url), resolve(p.fixture)]));
    await context.route(/^https?:\/\//, async (route) => {
      const url = route.request().url();
      if (url.startsWith(`${runtime.origin}/`)) return route.continue();
      const fixture = fixtures.get(stripHash(url));
      if (fixture) {
        return route.fulfill({
          status: 200,
          contentType: "text/html; charset=utf-8",
          body: readFileSync(fixture),
        });
      }
      observed.blockedRequests.push(url);
      return route.abort("blockedbyclient");
    });
    context.on("console", recordConsole(observed, "context"));
    context.on("page", (page: Page) => {
      page.on("pageerror", (error) => observed.consoleErrors.push(`pageerror: ${error.message}`));
    });
    await use(context);
    await context.close();
  },
  extensionId: async ({ context }, use) => {
    const worker = context.serviceWorkers()[0] ?? (await context.waitForEvent("serviceworker"));
    const id = new URL(worker.url()).host;
    await use(id);
  },
});

function stripHash(url: string): string {
  const parsed = new URL(url);
  parsed.hash = "";
  return parsed.href;
}

/** Number of elements matching a shadow-host selector whose open shadow root has rendered content. */
export async function mountedShadowHosts(
  page: Page,
  selector: string,
): Promise<{ hosts: number; rendered: number }> {
  return page.evaluate((sel) => {
    const hosts = Array.from(document.querySelectorAll(sel));
    const rendered = hosts.filter(
      (h) => (h.shadowRoot?.querySelectorAll("*").length ?? 0) > 0,
    ).length;
    return { hosts: hosts.length, rendered };
  }, selector);
}
