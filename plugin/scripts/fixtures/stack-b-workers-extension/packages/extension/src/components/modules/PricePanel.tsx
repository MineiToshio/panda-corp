import type { PriceView } from "@fx/shared/contracts";

/** Price panel mounted in the product page Shadow DOM. */
export function PricePanel({ view }: { view: PriceView | null }) {
  if (!view) return <section class="pl-panel">Cargando…</section>;
  return (
    <section class="pl-panel" data-verdict={view.verdict}>
      <h2>{view.title}</h2>
      <p>{`$${(view.priceMinor / 100).toFixed(2)} · ${view.verdict}`}</p>
    </section>
  );
}
