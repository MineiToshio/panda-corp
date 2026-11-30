import { Hono } from "hono";
import { cors } from "hono/cors";
import type { Env } from "./env";
import { problem } from "./lib/problem";
import { priceRoutes } from "./routes/price";

const app = new Hono<{ Bindings: Env }>();
app.use("*", cors());
app.route("/", priceRoutes);
app.notFound((c) => problem(c, 404, "Not found", { error: "not_found" }));
app.onError((_error, c) => problem(c, 500, "Internal error"));

export default app;
