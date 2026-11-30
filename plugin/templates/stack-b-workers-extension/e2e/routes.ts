import type { HostPage, OracleConfig, PopupPage } from "./_types";

/**
 * PROJECT-OWNED seed (stack-b-workers-extension): installed once, never byte-diffed by upgrade.
 * Declare every store page the content scripts mount on, served from a local HTML fixture; the
 * smoke gate is RED while this list is empty (an extension with no host page proves nothing).
 */
export const HOST_PAGES: HostPage[] = [];

/** The action popup and the landmark proving it rendered. */
export const POPUP: PopupPage = { path: "popup.html", ready: "main" };

/**
 * Visual-gate wiring to the frozen design oracle. Map every `build.profile` used by
 * oracle-states.json either to a build profile or to a declared non-visual reason.
 */
export const ORACLE: OracleConfig = {
  states: "docs/design/prototype/reference/oracle-states.json",
  prototype: "docs/design/prototype/index.html",
  query: "",
  profiles: {},
  nonVisualProfiles: {},
  // Incremental landing (BL-0341): surfaces not built yet, each with the WO that builds it; the
  // building WO removes its entry. Must be empty at build close-out.
  pendingProfiles: {},
  pendingStates: {},
};
