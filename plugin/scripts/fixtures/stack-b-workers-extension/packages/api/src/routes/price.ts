import { Hono } from "hono";
import type { Env } from "../env";
import { problem } from "../lib/problem";
import { getPriceView } from "../services/price";

/** GET /v1/price/:id */
export const priceRoutes = new Hono<{ Bindings: Env }>().get("/v1/price/:id", async (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return problem(c, 400, "Invalid request", { error: "invalid_request", field: "id" });
  }
  const view = await getPriceView(c.env.DB, id);
  if (!view) return problem(c, 404, "Not found", { error: "not_found" });
  return c.json(view, 200, { "access-control-allow-origin": "*" });
});
