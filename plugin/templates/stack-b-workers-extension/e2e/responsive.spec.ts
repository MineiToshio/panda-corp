import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

/**
 * Responsive Gate (DR-074) — DECLARED desktop-only for this stack (VERBATIM stack template, DR-059).
 * A Chrome MV3 extension renders inside desktop Chrome; the oracle's viewports drive the visual gate.
 * The opt-out is a decision, not an omission: this spec is RED the moment `.pandacorp/status.yaml`
 * targets mobile/responsive, because this harness has no mobile layout oracle to assert against.
 */
test("responsive scope: desktop-only target", () => {
  const status = readFileSync(".pandacorp/status.yaml", "utf8");
  const target = /^target_platforms:\s*["']?([\w-]+)/m.exec(status)?.[1];
  expect(target, "declare target_platforms in .pandacorp/status.yaml").toBeDefined();
  expect(
    target,
    "stack-b-workers-extension browser gates are desktop-only; a mobile/responsive target needs a responsive harness first",
  ).toBe("desktop");
});
