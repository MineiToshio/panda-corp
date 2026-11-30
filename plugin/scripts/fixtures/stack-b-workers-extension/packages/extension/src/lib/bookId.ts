/** Extracts the numeric product id from a store product path (`/<slug>/p/<id>`). */
export function bookIdFromPath(path: string): number | null {
  const match = /\/p\/(\d+)$/.exec(path);
  return match ? Number(match[1]) : null;
}
