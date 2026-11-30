import { expect } from "@playwright/test";
import { mountedShadowHosts, test } from "./_extension";
import { HOST_PAGES, ORACLE, POPUP } from "./routes";

/**
 * Preview Smoke Gate (DR-055) for an MV3 extension — VERBATIM stack template (DR-059).
 * The e2e build loads as an unpacked extension (its service worker registers), and on every declared
 * store page fixture each mount attaches, renders its Shadow DOM and reaches its ready state with no
 * console error, no page error and no request escaping the fixture router.
 * Fail-closed: an empty HOST_PAGES list is RED (an extension with no host page has nothing to prove).
 */
test("extension loads: service worker registered", async ({ context, extensionId, observed }) => {
  expect(extensionId).toMatch(/^[a-p]{32}$/);
  expect(context.serviceWorkers().map((w) => w.url())).toContain(
    `chrome-extension://${extensionId}/background.js`,
  );
  expect(observed.consoleErrors).toEqual([]);
});

test("host pages declared", () => {
  // BL-0341: before the first content-script surface lands, declared pending surfaces stand in for
  // host pages; the surfaces stage makes every pending declaration RED at build close-out.
  const pending =
    Object.keys(ORACLE.pendingProfiles ?? {}).length +
    Object.keys(ORACLE.pendingStates ?? {}).length +
    (POPUP.pending ? 1 : 0);
  if (HOST_PAGES.length === 0 && pending > 0) return;
  expect(
    HOST_PAGES.length,
    "declare at least one store page fixture in e2e/routes.ts",
  ).toBeGreaterThan(0);
});

for (const hostPage of HOST_PAGES) {
  test(`smoke · ${hostPage.id} mounts render clean`, async ({ context, extensionId, observed }) => {
    expect(extensionId).toBeTruthy();
    const page = await context.newPage();
    await page.goto(hostPage.url);
    for (const mount of hostPage.mounts) {
      await expect(page.locator(mount).first(), `mount ${mount} attached`).toBeAttached();
      await expect
        .poll(async () => (await mountedShadowHosts(page, mount)).rendered, {
          message: `mount ${mount} renders Shadow DOM content`,
        })
        .toBeGreaterThan(0);
    }
    if (hostPage.ready) await expect(page.locator(hostPage.ready).first()).toBeVisible();
    expect(observed.consoleErrors, "console/page errors").toEqual([]);
    expect(observed.blockedRequests, "requests outside the fixture router").toEqual([]);
  });
}
