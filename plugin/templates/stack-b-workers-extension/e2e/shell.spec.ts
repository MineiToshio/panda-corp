import { expect } from "@playwright/test";
import { mountedShadowHosts, test } from "./_extension";
import { HOST_PAGES, POPUP } from "./routes";

/**
 * Shell-Presence Gate (DR-075) for an MV3 extension — VERBATIM stack template (DR-059).
 * The extension's "shell" is its set of mounts plus the action popup: every declared mount appears
 * EXACTLY once per host page (a double injection or a missing anchor is RED), still once after the
 * page settles, and the popup renders its ready landmark with no console error.
 */
for (const hostPage of HOST_PAGES) {
  test(`shell · ${hostPage.id} single mounts`, async ({ context, observed }) => {
    const page = await context.newPage();
    await page.goto(hostPage.url);
    for (const mount of hostPage.mounts) {
      await expect(page.locator(mount).first()).toBeAttached();
    }
    if (hostPage.ready) await expect(page.locator(hostPage.ready).first()).toBeVisible();
    await page.waitForLoadState("networkidle");
    for (const mount of hostPage.mounts) {
      expect(await mountedShadowHosts(page, mount), `${mount} mounted exactly once`).toEqual({
        hosts: 1,
        rendered: 1,
      });
    }
    expect(observed.consoleErrors).toEqual([]);
  });
}

test("shell · popup renders", async ({ context, extensionId, observed }) => {
  // BL-0341: an unbuilt popup is reported pending (the surfaces stage enforces it at close-out).
  if (POPUP.pending) {
    test
      .info()
      .annotations.push({ type: "pending-surface", description: `popup: ${POPUP.pending}` });
    return;
  }
  const page = await context.newPage();
  await page.goto(`chrome-extension://${extensionId}/${POPUP.path}`);
  await expect(page.locator(POPUP.ready).first()).toBeVisible();
  expect(((await page.locator("body").textContent()) ?? "").trim().length).toBeGreaterThan(0);
  expect(observed.consoleErrors).toEqual([]);
});
