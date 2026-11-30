import { type PriceView, priceViewSchema } from "@fx/shared/contracts";

const API_ORIGIN = import.meta.env.WXT_API_ORIGIN ?? "https://api.example.invalid";

/** Fetches and validates the price view of one book. */
export async function fetchPrice(id: number): Promise<PriceView> {
  const res = await fetch(`${API_ORIGIN}/v1/price/${id}`, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`price request failed: ${res.status}`);
  return priceViewSchema.parse(await res.json());
}
