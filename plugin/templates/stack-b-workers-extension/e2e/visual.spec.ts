import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { BrowserContext, Page, TestInfo } from "@playwright/test";
import { expect } from "@playwright/test";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import { mountedShadowHosts, test } from "./_extension";
import type { OracleProfile, OracleState } from "./_types";
import { HOST_PAGES, ORACLE, POPUP } from "./routes";

/**
 * Visual-Fidelity Gate (DR-056) for an MV3 extension — VERBATIM stack template (DR-059).
 * The oracle is the frozen prototype itself, never the build's own screenshot: for every recipe in
 * the design's oracle-states.json the prototype is rendered at the recipe's route/actions and the
 * build at its profile (host fixture page with the Shadow-DOM mount attached, or the popup), both
 * captured at the recipe's viewport/theme/masks, and compared slice by slice with pixelmatch
 * (YIQ threshold 0.1, anti-aliasing ignored, at most 0.5% differing pixels per 900 px slice unless
 * the design review set other values in routes.ts). Fail-closed: a missing oracle or prototype, an
 * unknown build profile or a profile whose mount never renders is RED. Profiles that are not
 * pixel-compared (Chrome-owned surfaces) must be declared with a reason in ORACLE.nonVisualProfiles.
 */
const MAX_DIFF = ORACLE.maxDiffRatio ?? 0.005;
const SLICE = ORACLE.sliceHeight ?? 900;
const THRESHOLD = ORACLE.threshold ?? 0.1;

function loadStates(): OracleState[] {
  const path = resolve(ORACLE.states);
  if (!existsSync(path)) return [];
  return (JSON.parse(readFileSync(path, "utf8")) as { states: OracleState[] }).states;
}
const STATES = loadStates();

test("visual oracle present", () => {
  expect(existsSync(resolve(ORACLE.states)), `oracle missing: ${ORACLE.states}`).toBe(true);
  expect(existsSync(resolve(ORACLE.prototype)), `prototype missing: ${ORACLE.prototype}`).toBe(
    true,
  );
  expect(STATES.length, "oracle-states.json declares no state").toBeGreaterThan(0);
  const unknown = STATES.filter(
    (s) => !ORACLE.profiles[s.build.profile] && !ORACLE.nonVisualProfiles[s.build.profile],
  ).map((s) => `${s.key} (${s.build.profile})`);
  expect(unknown, "oracle profiles not mapped in e2e/routes.ts ORACLE").toEqual([]);
});

async function runPrototypeActions(page: Page, state: OracleState) {
  for (const action of state.prototype.actions) {
    const [kind, target] = Object.entries(action)[0] ?? [];
    if (kind === "click" && target) await page.locator(target).first().click();
    else if (kind === "hover" && target) await page.locator(target).first().hover();
    else if (kind === "waitFor" && target) await page.locator(target).first().waitFor();
    else if (kind === "press" && target) await page.keyboard.press(target);
    else throw new Error(`${state.key}: unsupported prototype action ${JSON.stringify(action)}`);
  }
}

async function capture(page: Page, state: OracleState): Promise<PNG> {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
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

async function renderPrototype(
  context: BrowserContext,
  state: OracleState,
  frame: Frame,
): Promise<PNG> {
  const page = await context.newPage();
  await page.setViewportSize(frame.viewport);
  await page.emulateMedia({ colorScheme: frame.scheme, reducedMotion: "reduce" });
  await page.goto(
    `${pathToFileURL(resolve(ORACLE.prototype)).href}${ORACLE.query}${state.prototype.route}`,
  );
  await runPrototypeActions(page, state);
  const png = await capture(page, state);
  await page.close();
  return png;
}

async function openBuildProfile(
  page: Page,
  profile: OracleProfile,
  extensionId: string,
  key: string,
) {
  if (profile.popup) {
    await page.goto(`chrome-extension://${extensionId}/${POPUP.path}`);
    await expect(page.locator(POPUP.ready).first()).toBeVisible();
    return;
  }
  const hostPage = HOST_PAGES.find((p) => p.id === profile.page);
  if (!hostPage) throw new Error(`${key}: profile page '${profile.page}' is not in HOST_PAGES`);
  await page.goto(hostPage.url);
  if (hostPage.ready) await expect(page.locator(hostPage.ready).first()).toBeVisible();
}

async function renderBuild(
  context: BrowserContext,
  state: OracleState,
  frame: Frame,
  extensionId: string,
): Promise<PNG> {
  const profile = ORACLE.profiles[state.build.profile];
  if (!profile) throw new Error(`${state.key}: unmapped profile ${state.build.profile}`);
  const page = await context.newPage();
  await page.setViewportSize(frame.viewport);
  await page.emulateMedia({ colorScheme: frame.scheme, reducedMotion: "reduce" });
  await ORACLE.prepare?.(page, state);
  await openBuildProfile(page, profile, extensionId, state.key);
  const mount = profile.mount;
  if (mount) {
    await expect
      .poll(async () => (await mountedShadowHosts(page, mount)).rendered, {
        message: `${state.key}: Shadow-DOM mount ${mount} must render before the capture`,
      })
      .toBeGreaterThan(0);
  }
  await ORACLE.act?.(page, state);
  const png = await capture(page, state);
  await page.close();
  return png;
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

for (const state of STATES) {
  if (!ORACLE.profiles[state.build.profile]) continue;
  test(`visual · ${state.key}`, async ({ context, extensionId, observed }, testInfo) => {
    const failures: string[] = [];
    for (const frame of framesOf(state)) {
      const expected = await renderPrototype(context, state, frame);
      const actual = await renderBuild(context, state, frame, extensionId);
      failures.push(...compare(expected, actual, testInfo, frame.label));
    }
    expect(failures, "visual mismatches against the prototype oracle").toEqual([]);
    expect(observed.consoleErrors).toEqual([]);
    expect(observed.blockedRequests).toEqual([]);
  });
}
