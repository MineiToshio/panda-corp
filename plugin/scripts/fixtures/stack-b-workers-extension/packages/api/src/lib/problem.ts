import type { Context } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";

/** RFC 9457 problem+json response with optional extension members. */
export function problem(
  c: Context,
  status: ContentfulStatusCode,
  title: string,
  extra: Record<string, unknown> = {},
) {
  return c.newResponse(JSON.stringify({ type: "about:blank", title, status, ...extra }), status, {
    "content-type": "application/problem+json",
  });
}
