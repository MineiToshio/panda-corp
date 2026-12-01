import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

/**
 * Prototype addressing of an oracle recipe (DR-056, BL-0348) — VERBATIM stack template (DR-059),
 * kept free of Playwright so the factory can unit-test it. A recipe's `prototype.route` takes one of
 * three forms:
 *   - `#hash`           → ORACLE.prototype + ORACLE.query + `#hash`;
 *   - `?query[#hash]`   → ORACLE.prototype with ORACLE.query merged with the route's query (the
 *                         route's keys override ORACLE.query's, its new keys are appended) + `#hash`;
 *   - a mock-file route uses the legacy file and hash splitting. Any "?" is part of the filename.
 */
function splitHash(route: string): [string, string] {
  const at = route.indexOf("#");
  return at < 0 ? [route, ""] : [route.slice(0, at), route.slice(at)];
}

/** Preserve untouched base parameters and append the route's values for each overridden or new key. */
function mergeQuery(base: string, route: string): string {
  const merged = new URLSearchParams(base.replace(/^\?/, ""));
  const overrides = new URLSearchParams(route.replace(/^\?/, ""));
  for (const key of new Set(overrides.keys())) {
    merged.delete(key);
    for (const value of overrides.getAll(key)) merged.append(key, value);
  }
  const text = merged.toString();
  return text ? `?${text}` : "";
}

/** The repository-relative file a prototype route renders (main prototype or a mock file). */
export function prototypeFile(route: string, prototype: string): string {
  if (route.startsWith("#") || route.startsWith("?")) return prototype;
  return route.split("#")[0] ?? route;
}

/** The file:// URL the prototype side of a recipe opens. */
export function prototypeUrl(
  route: string,
  prototype: string,
  baseQuery: string,
  root = process.cwd(),
): string {
  if (route.startsWith("#")) {
    return `${pathToFileURL(resolve(root, prototype)).href}${baseQuery}${route}`;
  }
  if (route.startsWith("?")) {
    const [query, hash] = splitHash(route);
    return `${pathToFileURL(resolve(root, prototype)).href}${mergeQuery(baseQuery, query)}${hash}`;
  }
  const [file = route, hash] = route.split("#");
  return `${pathToFileURL(resolve(root, file)).href}${hash ? `#${hash}` : ""}`;
}

/**
 * The page expression a `{ "js": "<statements>" }` recipe action evaluates: the frozen design's
 * reviewed statements run as an async function body, so `await` works and a `throw` (or a rejected
 * promise) fails the recipe. The statements are design-owned data (oracle-states.json), never
 * build-authored code.
 */
export function jsActionExpression(source: string): string {
  if (typeof source !== "string" || source.trim() === "") {
    throw new Error("js action must be a non-empty string of statements");
  }
  return `(async () => {\n${source}\n})()`;
}
