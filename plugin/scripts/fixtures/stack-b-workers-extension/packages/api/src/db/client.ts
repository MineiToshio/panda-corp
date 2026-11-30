import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

/** Builds the Drizzle client for one request; the data layer is its only consumer. */
export function createDb(d1: D1Database) {
  return drizzle(d1, { schema });
}

/** Drizzle client type shared by the query modules. */
export type Db = ReturnType<typeof createDb>;
