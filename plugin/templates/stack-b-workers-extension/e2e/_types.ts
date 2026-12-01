import type { Page } from "@playwright/test";

/**
 * Project-facing types of the extension browser gates (stack-b-workers-extension). VERBATIM stack
 * template (DR-059); the project fills `e2e/routes.ts` with values of these types.
 */

/** One store page served from a fixture, with the extension mounts expected on it. */
export interface HostPage {
  /** Stable id used in test titles and by oracle profiles. */
  id: string;
  /** The real store URL the content script matches (served from `fixture`, never fetched live). */
  url: string;
  /** Repository-relative HTML fixture answering `url`. */
  fixture: string;
  /** Shadow-host selectors (WXT `createShadowRootUi` names) that must mount exactly once. */
  mounts: string[];
  /** Optional selector (pierces open shadow roots) proving the mount reached its ready state. */
  ready?: string;
}

/** The extension popup and the selector proving it rendered. */
export interface PopupPage {
  /** Path inside the extension, e.g. `popup.html`. */
  path: string;
  /** Selector that must be visible once the popup rendered. */
  ready: string;
  /**
   * Incremental landing (BL-0341): set while the popup is not built yet, with the work order that
   * builds it. The shell popup check is reported pending instead of run; the `surfaces` stage
   * fails the gate once completeness is required (build close-out, `phase: release`).
   */
  pending?: string;
}

/** How one `oracle-states.json` build profile is reached in the build. */
export interface OracleProfile {
  /** Host page id (from HOST_PAGES) the profile renders on. */
  page?: string;
  /** True when the profile is the extension popup. */
  popup?: boolean;
  /**
   * True when the profile is a static page served by the Worker (Workers static assets) at the
   * recipe's `build.route`, opened in a plain browser context without the extension.
   */
  site?: boolean;
  /** Site profiles only: false renders the page with JavaScript disabled (no-JS public pages). */
  javaScriptEnabled?: boolean;
  /** Shadow host that must be attached before the capture (Shadow-DOM capture proof). */
  mount?: string;
}

/** One oracle recipe, as written by the frozen design. */
export interface OracleState {
  key: string;
  viewports: { width: number; height: number }[];
  themes: string[];
  masks: string[];
  /**
   * A `#hash` route uses ORACLE.prototype and ORACLE.query. A `?query[#hash]` route overrides
   * query keys on that prototype. A repository-relative mock file can include a hash.
   */
  prototype: {
    route: string;
    /** Ordered click, hover, waitFor, press or design-authored async js statements. */
    actions: Record<string, string>[];
    capture: "full" | "viewport";
    source?: string;
  };
  build: { route: string; profile: string; [extra: string]: unknown };
}

/** Visual-gate configuration owned by the project's routes.ts. */
export interface OracleConfig {
  /** Repository-relative path of the frozen oracle-states.json. */
  states: string;
  /** Repository-relative path of the live prototype HTML. */
  prototype: string;
  /** Query string appended to the prototype URL (demo off, host page, theme...). */
  query: string;
  /** Build profiles the visual gate renders. */
  profiles: Record<string, OracleProfile>;
  /** Profiles that are not pixel-compared, each with the reason (Chrome-owned surfaces...). */
  nonVisualProfiles: Record<string, string>;
  /**
   * Incremental landing (BL-0341): oracle build profiles whose surface is not built yet, each with
   * the work order that builds it. Their states are reported pending, not compared. A profile is
   * either mapped in `profiles` or pending, never both; the entry is removed by the work order that
   * builds the surface. Allowed during implementation; must be empty at build close-out.
   */
  pendingProfiles?: Record<string, string>;
  /**
   * Incremental landing (BL-0341): oracle states of a MAPPED profile that are not built yet (exact
   * state key, or a prefix ending in "/" such as "frd-08-wrong-match/"), each with its work order.
   */
  pendingStates?: Record<string, string>;
  /** Seeds the scenario before navigation (storage, API doubles). */
  prepare?: (page: Page, state: OracleState) => Promise<void>;
  /** Performs the recipe's build actions after the mount is ready. */
  act?: (page: Page, state: OracleState) => Promise<void>;
  /**
   * Repository-relative computed-styles.json of the frozen design (`{properties, components}`).
   * When set, every component whose `route` equals a recipe's prototype route is compared
   * property by property, prototype vs build, in the same recipe frame.
   */
  computedStyles?: string;
  /** axe-core tags checked on every build capture (default WCAG 2.0/2.1/2.2 A+AA). */
  axeTags?: string[];
  /** Max differing-pixel ratio per slice (design default 0.005). */
  maxDiffRatio?: number;
  /** Slice height in CSS px (design default 900). */
  sliceHeight?: number;
  /** pixelmatch YIQ threshold (design default 0.1). */
  threshold?: number;
}
