import type { PriceView } from "@fx/shared/contracts";
import { render } from "preact";
import { PricePanel } from "@/components/modules/PricePanel";
import { bookIdFromPath } from "@/lib/bookId";

const STYLE =
  ".pl-panel{font:16px/1.4 sans-serif;padding:12px;border:1px solid #2b6;border-radius:8px;color:#123}";

export default defineContentScript({
  matches: ["https://www.buscalibre.cl/*"],
  cssInjectionMode: "manual",
  async main(ctx) {
    const id = bookIdFromPath(location.pathname);
    if (id === null) return;
    const ui = await createShadowRootUi(ctx, {
      name: "fx-price-panel",
      position: "inline",
      anchor: "#product-info",
      onMount(container, shadow) {
        const style = document.createElement("style");
        style.textContent = STYLE;
        shadow.append(style);
        render(<PricePanel view={null} />, container);
        browser.runtime
          .sendMessage({ type: "price", id })
          .then((view: PriceView) => render(<PricePanel view={view} />, container));
        return container;
      },
      onRemove(container) {
        if (container) render(null, container);
      },
    });
    ui.mount();
  },
});
