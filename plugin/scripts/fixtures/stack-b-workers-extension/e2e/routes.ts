import type { HostPage, OracleConfig, PopupPage } from "./_types";

/** Store pages served from fixtures, with the mounts the content scripts must attach. */
export const HOST_PAGES: HostPage[] = [
  {
    id: "product",
    url: "https://www.buscalibre.cl/libro-mar-de-linternas-n-03/p/7",
    fixture: "e2e/fixtures/pages/product.html",
    mounts: ["fx-price-panel"],
    ready: "fx-price-panel [data-verdict]",
  },
];

/** The action popup. */
export const POPUP: PopupPage = { path: "popup.html", ready: "main.pl-popup" };

/** Prototype oracle wiring for the visual gate. */
export const ORACLE: OracleConfig = {
  states: "docs/design/prototype/reference/oracle-states.json",
  prototype: "docs/design/prototype/prototype.html",
  computedStyles: "docs/design/prototype/reference/computed-styles.json",
  query: "",
  profiles: {
    "product-content-script": { page: "product", mount: "fx-price-panel" },
    "chrome-action-popup": { popup: true },
    "static-site": { site: true, javaScriptEnabled: false },
  },
  nonVisualProfiles: {
    "native-chrome-action-or-notification":
      "Chrome-owned surface; payload and badge are unit-tested",
  },
};
