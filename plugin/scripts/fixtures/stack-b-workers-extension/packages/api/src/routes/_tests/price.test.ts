import { env } from "cloudflare:workers";
import { describe, expect, test } from "vitest";
import { createDb } from "../../db/client";
import app from "../../index";
import { createBook } from "../../queries/books";

describe("GET /v1/price/:id", () => {
  test("returns the price view with its verdict", async () => {
    await createBook(createDb(env.DB), { id: 7, title: "Mar", priceMinor: 900 });
    const res = await app.request("/v1/price/7", {}, env);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ id: 7, verdict: "good" });
  });

  test("answers problem+json for an unknown book", async () => {
    const res = await app.request("/v1/price/8", {}, env);
    expect(res.status).toBe(404);
    expect(res.headers.get("content-type")).toBe("application/problem+json");
  });
});
