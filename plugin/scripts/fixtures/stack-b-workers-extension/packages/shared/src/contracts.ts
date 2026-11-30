import { z } from "zod";

/** Response contract of GET /v1/price/:id. */
export const priceViewSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  priceMinor: z.number().int(),
  verdict: z.enum(["good", "normal", "expensive"]),
});

/** Parsed price view. */
export type PriceView = z.infer<typeof priceViewSchema>;
