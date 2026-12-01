import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import type { Browser, BrowserContext, Page, TestInfo } from "@playwright/test";
import { chromium, expect } from "@playwright/test";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import { e2eRuntime, mountedShadowHosts, test } from "./_extension";
import { jsActionExpression, prototypeFile, prototypeUrl } from "./_oracle-route";
import type { OracleProfile, OracleState } from "./_types";
import { HOST_PAGES, ORACLE, POPUP } from "./routes";

/**
 * Visual-Fidelity Gate (DR-056) for an MV3 extension and its Worker-served static pages — VERBATIM
 * stack template (DR-059). The oracle is the frozen prototype itself, never the build's own
 * screenshot. For every recipe in the design's oracle-states.json, in every viewport × theme frame:
 *   - the prototype renders at the recipe's route + actions: a "#hash" route on ORACLE.prototype, a
 *     "?query#hash" route on ORACLE.prototype with the query merged over ORACLE.query (BL-0348), or a
 *     repository-relative mock file (optionally with a hash) for surfaces such as FRD
 *     static pages; actions are click / hover / waitFor / press and `js` (the design's reviewed
 *     statements, run in the page as an async function body; a throw fails the recipe);
 *   - the build renders at its profile: a host fixture page with the Shadow-DOM mount attached, the
 *     popup, or a static `site` page served by the Worker (`wrangler dev`) in a plain context,
 *     optionally with JavaScript disabled;
 *   - L1/L2 computed styles (when ORACLE.computedStyles is set): every component of the design's
 *     computed-styles.json whose route is the recipe's route is compared property by property,
 *     prototype vs build (typography, paint, display and dimensions exact; padding, margin, gap,
 *     radius, shadow and offsets within 1 px); visible in the prototype but absent in the build is RED;
 *   - L3 pixels: pixelmatch per 900 px slice (YIQ 0.1, anti-aliasing ignored, ≤ 0.5 % per slice);
 *   - L4 a11y: axe-core WCAG A/AA on the build capture (the mount only, for content scripts) with
 *     0 serious/critical violations, in a reduced-motion context.
 * Fail-closed: a missing oracle, prototype, mock or computed-styles file, an unknown build profile or
 * a mount that never renders is RED. Chrome-owned surfaces are declared in ORACLE.nonVisualProfiles.
 */
const MAX_DIFF = ORACLE.maxDiffRatio ?? 0.005;
const SLICE = ORACLE.sliceHeight ?? 900;
const THRESHOLD = ORACLE.threshold ?? 0.1;
const AXE_TAGS = ORACLE.axeTags ?? ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const TOLERANT = new Set([
  "padding",
  "margin",
  "gap",
  "border-radius",
  "box-shadow",
  "top",
  "right",
  "bottom",
  "left",
  "outline-offset",
]);

interface ComputedComponent {
  route: string;
  selector: string;
  children?: string[];
}
interface ComputedReference {
  properties: string[];
  components: Record<string, ComputedComponent>;
}

function loadStates(): OracleState[] {
  const path = resolve(ORACLE.states);
  if (!existsSync(path)) return [];
  return (JSON.parse(readFileSync(path, "utf8")) as { states: OracleState[] }).states;
}
const STATES = loadStates();
const PENDING_PROFILES = ORACLE.pendingProfiles ?? {};
const PENDING_STATES = ORACLE.pendingStates ?? {};

/** The pending declaration covering a state (BL-0341 incremental landing), if any. */
function pendingReason(state: OracleState): string | undefined {
  const byProfile = PENDING_PROFILES[state.build.profile];
  if (byProfile) return `profile ${state.build.profile}: ${byProfile}`;
  const key = Object.keys(PENDING_STATES).find((k) =>
    k.endsWith("/") ? state.key.startsWith(k) : state.key === k,
  );
  return key ? `${key}: ${PENDING_STATES[key]}` : undefined;
}

function loadComputed(): ComputedReference | null {
  if (!ORACLE.computedStyles || !existsSync(resolve(ORACLE.computedStyles))) return null;
  return JSON.parse(readFileSync(resolve(ORACLE.computedStyles), "utf8")) as ComputedReference;
}
const COMPUTED = loadComputed();

test("visual oracle present", () => {
  expect(existsSync(resolve(ORACLE.states)), `oracle missing: ${ORACLE.states}`).toBe(true);
  expect(existsSync(resolve(ORACLE.prototype)), `prototype missing: ${ORACLE.prototype}`).toBe(
    true,
  );
  expect(STATES.length, "oracle-states.json declares no state").toBeGreaterThan(0);
  const unknown = STATES.filter(
    (s) =>
      !ORACLE.profiles[s.build.profile] &&
      !ORACLE.nonVisualProfiles[s.build.profile] &&
      !PENDING_PROFILES[s.build.profile],
  ).map((s) => `${s.key} (${s.build.profile})`);
  expect(unknown, "oracle profiles not mapped in e2e/routes.ts ORACLE").toEqual([]);
  const missingMocks = STATES.filter((s) => ORACLE.profiles[s.build.profile] && !pendingReason(s))
    .map((s) => prototypeFile(s.prototype.route, ORACLE.prototype))
    .filter((file) => !existsSync(resolve(file)));
  expect(missingMocks, "prototype/mock files referenced by the oracle").toEqual([]);
  if (ORACLE.computedStyles) {
    expect(COMPUTED, `computed styles missing: ${ORACLE.computedStyles}`).not.toBeNull();
  }
});

async function runPrototypeActions(page: Page, state: OracleState) {
  for (const action of state.prototype.actions) {
    const [kind, target] = Object.entries(action)[0] ?? [];
    if (kind === "js") {
      try {
        await page.evaluate(jsActionExpression(target ?? ""));
      } catch (error) {
        throw new Error(`${state.key}: js action failed: ${(error as Error).message}`, {
          cause: error,
        });
      }
      continue;
    }
    if (target) {
      switch (kind) {
        case "click":
          await page.locator(target).first().click();
          continue;
        case "hover":
          await page.locator(target).first().hover();
          continue;
        case "waitFor":
          await page.locator(target).first().waitFor();
          continue;
        case "press":
          await page.keyboard.press(target);
          continue;
      }
    }
    throw new Error(`${state.key}: unsupported prototype action ${JSON.stringify(action)}`);
  }
}

async function capture(page: Page, state: OracleState, scripts = true): Promise<PNG> {
  // A no-JS page cannot run the settle script; its load event already waited for fonts and images.
  if (scripts) {
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });
  } else {
    await page.waitForLoadState("load");
  }
  const buffer = await page.screenshot({
    fullPage: state.prototype.capture === "full",
    animations: "disabled",
    caret: "hide",
    mask: state.masks.map((selector) => page.locator(selector)),
  });
  return PNG.sync.read(buffer);
}

function compare(expected: PNG, actual: PNG, testInfo: TestInfo, label: string): string[] {
  if (expected.width !== actual.width || expected.height !== actual.height) {
    return [
      `${label}: size ${actual.width}x${actual.height} != prototype ${expected.width}x${expected.height}`,
    ];
  }
  const failures: string[] = [];
  const { width } = expected;
  for (let top = 0; top < expected.height; top += SLICE) {
    const height = Math.min(SLICE, expected.height - top);
    const bytes = width * height * 4;
    const start = top * width * 4;
    const diff = new PNG({ width, height });
    const differing = pixelmatch(
      expected.data.subarray(start, start + bytes),
      actual.data.subarray(start, start + bytes),
      diff.data,
      width,
      height,
      { threshold: THRESHOLD, includeAA: false },
    );
    const ratio = differing / (width * height);
    if (ratio > MAX_DIFF) {
      const file = testInfo.outputPath(`${label}-slice-${top}.diff.png`);
      writeFileSync(file, PNG.sync.write(diff));
      failures.push(
        `${label} slice y=${top}: ${(ratio * 100).toFixed(2)}% differing pixels (max ${MAX_DIFF * 100}%), diff ${file}`,
      );
    }
  }
  return failures;
}

let siteBrowser: Browser | undefined;
test.afterAll(async () => {
  await siteBrowser?.close();
});

type StyleSnapshot = Record<string, Record<string, string> | null>;

/** Root selector, a "doc:" selector anywhere in the document, or a descendant of the root. */
function targetSelector(component: ComputedComponent, target: string): string {
  if (target === component.selector) return target;
  if (target.startsWith("doc:")) return target.slice(4);
  return `${component.selector} ${target}`;
}

/** Computed properties of each component target (root + children) visible on the page. */
async function readStyles(page: Page, route: string): Promise<StyleSnapshot> {
  const snapshot: StyleSnapshot = {};
  if (!COMPUTED) return snapshot;
  for (const [name, component] of Object.entries(COMPUTED.components)) {
    if (component.route !== route) continue;
    const targets = [component.selector, ...(component.children ?? [])];
    for (const target of targets) {
      const locator = page.locator(targetSelector(component, target)).first();
      const key = `${name} :: ${target}`;
      if ((await locator.count()) === 0) {
        snapshot[key] = null;
        continue;
      }
      snapshot[key] = await locator.evaluate((element, properties) => {
        const style = getComputedStyle(element);
        return Object.fromEntries(properties.map((p) => [p, style.getPropertyValue(p)]));
      }, COMPUTED.properties);
    }
  }
  return snapshot;
}

function withinOnePixel(a: string, b: string): boolean {
  const numbers = (v: string) => (v.match(/-?\d*\.?\d+(?=px)/g) ?? []).map(Number);
  const shape = (v: string) => v.replace(/-?\d*\.?\d+px/g, "#");
  const na = numbers(a);
  const nb = numbers(b);
  return (
    shape(a) === shape(b) &&
    na.length === nb.length &&
    na.every((n, i) => Math.abs(n - (nb[i] ?? Number.NaN)) <= 1)
  );
}

function compareStyles(expected: StyleSnapshot, actual: StyleSnapshot, label: string): string[] {
  const failures: string[] = [];
  for (const [key, want] of Object.entries(expected)) {
    if (!want || want.display === "none" || want.visibility === "hidden") continue;
    const got = actual[key];
    if (!got) {
      failures.push(
        `${label} computed style: ${key} visible in the prototype, absent in the build`,
      );
      continue;
    }
    for (const [property, value] of Object.entries(want)) {
      const ok = TOLERANT.has(property)
        ? withinOnePixel(value, got[property] ?? "")
        : value === got[property];
      if (!ok)
        failures.push(
          `${label} computed style: ${key} ${property} '${got[property]}' != prototype '${value}'`,
        );
    }
  }
  return failures;
}

/**
 * axe needs page scripts. For a no-JS page the rendered no-JS DOM is replayed, scripts stripped,
 * at the same URL in a scripting context (subresources still come from the Worker), then analysed.
 */
async function axePage(
  page: Page,
  profile: OracleProfile,
): Promise<{ target: Page; done: () => Promise<void> }> {
  if (profile.javaScriptEnabled !== false) return { target: page, done: async () => {} };
  siteBrowser ??= await chromium.launch({ channel: "chromium" });
  const context = await siteBrowser.newContext({
    deviceScaleFactor: 1,
    viewport: page.viewportSize(),
  });
  const url = page.url();
  const html = (await page.content()).replace(/<script\b[\s\S]*?<\/script>/gi, "");
  await context.route(url, (route) =>
    route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: html }),
  );
  const target = await context.newPage();
  await target.goto(url);
  return { target, done: () => context.close() };
}

async function axeFailures(page: Page, profile: OracleProfile, label: string): Promise<string[]> {
  const { target, done } = await axePage(page, profile);
  let builder = new AxeBuilder({ page: target }).withTags(AXE_TAGS);
  if (profile.mount) builder = builder.include(profile.mount);
  const { violations } = await builder.analyze();
  await done();
  return violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${label} axe: ${v.id} (${v.impact}) on ${v.nodes.length} node(s): ${v.help}`);
}

interface Frame {
  viewport: { width: number; height: number };
  scheme: "light" | "dark";
  label: string;
}

function framesOf(state: OracleState): Frame[] {
  return state.viewports.flatMap((viewport) =>
    state.themes.map((theme) => ({
      viewport,
      scheme: theme === "dark" ? ("dark" as const) : ("light" as const),
      label: `${state.key.replaceAll("/", "__")}-${viewport.width}x${viewport.height}-${theme}`,
    })),
  );
}

interface Rendered {
  png: PNG;
  styles: StyleSnapshot;
  extra: string[];
}

async function setFrame(page: Page, frame: Frame) {
  await page.setViewportSize(frame.viewport);
  await page.emulateMedia({ colorScheme: frame.scheme, reducedMotion: "reduce" });
}

async function renderPrototype(
  context: BrowserContext,
  state: OracleState,
  frame: Frame,
): Promise<Rendered> {
  const page = await context.newPage();
  await setFrame(page, frame);
  await page.goto(prototypeUrl(state.prototype.route, ORACLE.prototype, ORACLE.query));
  await runPrototypeActions(page, state);
  const png = await capture(page, state);
  const styles = await readStyles(page, state.prototype.route);
  await page.close();
  return { png, styles, extra: [] };
}

async function openBuildProfile(
  page: Page,
  profile: OracleProfile,
  extensionId: string,
  state: OracleState,
) {
  if (profile.site) {
    await page.goto(`${e2eRuntime().origin}${state.build.route}`);
    return;
  }
  if (profile.popup) {
    await page.goto(`chrome-extension://${extensionId}/${POPUP.path}`);
    await expect(page.locator(POPUP.ready).first()).toBeVisible();
    return;
  }
  const hostPage = HOST_PAGES.find((p) => p.id === profile.page);
  if (!hostPage)
    throw new Error(`${state.key}: profile page '${profile.page}' is not in HOST_PAGES`);
  await page.goto(hostPage.url);
  if (hostPage.ready) await expect(page.locator(hostPage.ready).first()).toBeVisible();
}

async function renderBuild(
  page: Page,
  state: OracleState,
  frame: Frame,
  extensionId: string,
): Promise<Rendered> {
  const profile = ORACLE.profiles[state.build.profile];
  if (!profile) throw new Error(`${state.key}: unmapped profile ${state.build.profile}`);
  await setFrame(page, frame);
  await ORACLE.prepare?.(page, state);
  await openBuildProfile(page, profile, extensionId, state);
  const mount = profile.mount;
  if (mount) {
    await expect
      .poll(async () => (await mountedShadowHosts(page, mount)).rendered, {
        message: `${state.key}: Shadow-DOM mount ${mount} must render before the capture`,
      })
      .toBeGreaterThan(0);
  }
  await ORACLE.act?.(page, state);
  const png = await capture(page, state, profile.javaScriptEnabled !== false);
  const styles = await readStyles(page, state.prototype.route);
  const extra = await axeFailures(page, profile, frame.label);
  return { png, styles, extra };
}

/** A page for the build: the extension context, or a plain (optionally no-JS) context for `site`. */
async function buildPage(context: BrowserContext, profile: OracleProfile): Promise<Page> {
  if (!profile.site) return context.newPage();
  siteBrowser ??= await chromium.launch({ channel: "chromium" });
  const plain = await siteBrowser.newContext({
    javaScriptEnabled: profile.javaScriptEnabled ?? true,
    deviceScaleFactor: 1,
  });
  return plain.newPage();
}

const PENDING = STATES.flatMap((s) => {
  const reason = pendingReason(s);
  return reason ? [`${s.key} — ${reason}`] : [];
});
test("visual pending surfaces (reported, enforced by the surfaces stage)", () => {
  test
    .info()
    .annotations.push(...PENDING.map((description) => ({ type: "pending-surface", description })));
  expect(PENDING.length).toBeGreaterThanOrEqual(0);
});

for (const state of STATES) {
  const profile = ORACLE.profiles[state.build.profile];
  if (!profile || pendingReason(state)) continue;
  test(`visual · ${state.key}`, async ({ context, extensionId, observed }, testInfo) => {
    const failures: string[] = [];
    for (const frame of framesOf(state)) {
      const expected = await renderPrototype(context, state, frame);
      const page = await buildPage(context, profile);
      const actual = await renderBuild(page, state, frame, extensionId);
      if (profile.site) await page.context().close();
      else await page.close();
      failures.push(...compareStyles(expected.styles, actual.styles, frame.label));
      failures.push(...compare(expected.png, actual.png, testInfo, frame.label));
      failures.push(...actual.extra);
    }
    expect(failures, "visual mismatches against the prototype oracle").toEqual([]);
    expect(observed.consoleErrors).toEqual([]);
    expect(observed.blockedRequests).toEqual([]);
  });
}
