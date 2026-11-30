/** Price verdict shared by the API and the extension. */
export type Verdict = "good" | "normal" | "expensive";

/** Classifies a price in minor units against the fixed fixture thresholds. */
export function computeVerdict(priceMinor: number): Verdict {
  if (priceMinor < 1000) return "good";
  if (priceMinor < 5000) return "normal";
  return "expensive";
}
