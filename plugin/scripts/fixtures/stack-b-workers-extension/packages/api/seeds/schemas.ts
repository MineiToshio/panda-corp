import { z } from "zod";

/** Zod schema registry for the seed authorities in this folder (one key per <name>.json). */
export const seedSchemas = {
  stores: z.array(z.object({ country: z.string().length(2), host: z.string().min(1) })),
};
