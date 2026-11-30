// Seed validation stage (stack-b-workers-extension). Managed VERBATIM as .pandacorp/check-seeds.mjs and
// conformance-checked by /pandacorp:upgrade; run by verify.sh as `node --import tsx` (the tsx loader, no tsx CLI IPC socket) so it can import
// the project's TypeScript schema registry.
//
// Contract: every `packages/api/seeds/<name>.json` is an authority file in git whose shape is fixed by
// the Zod schema registered under `<name>` in `packages/api/seeds/schemas.ts`
// (`export const seedSchemas = { "<name>": zodSchema, ... }`). RED on: an unregistered seed file, a
// registered schema without its file, an unparseable JSON file, or any Zod issue. No seeds directory
// means the project has no seed authorities (N/A, printed). Exit 0 = green, 1 = red.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const SEEDS_DIR = resolve("packages/api/seeds");
const REGISTRY = join(SEEDS_DIR, "schemas.ts");

if (!existsSync(SEEDS_DIR)) {
  console.log("✓ seed-validate: no packages/api/seeds directory (N/A: no seed authorities)");
  process.exit(0);
}
const seedFiles = readdirSync(SEEDS_DIR)
  .filter((name) => name.endsWith(".json"))
  .sort();
if (!existsSync(REGISTRY)) {
  console.log(
    `✗ seed-validate: packages/api/seeds/ exists but packages/api/seeds/schemas.ts is missing — every seed file needs a registered Zod schema (export const seedSchemas = { "<name>": schema })`,
  );
  process.exit(1);
}

const registry = await import(pathToFileURL(REGISTRY).href);
const schemas = registry.seedSchemas;
if (schemas === null || typeof schemas !== "object" || Array.isArray(schemas)) {
  console.log("✗ seed-validate: packages/api/seeds/schemas.ts must export a `seedSchemas` object");
  process.exit(1);
}

const failures = [];
const registered = new Set(Object.keys(schemas));
for (const file of seedFiles) {
  const name = file.slice(0, -".json".length);
  const path = `packages/api/seeds/${file}`;
  const schema = schemas[name];
  registered.delete(name);
  if (!schema || typeof schema.safeParse !== "function") {
    failures.push(`${path}: no Zod schema registered as seedSchemas["${name}"]`);
    continue;
  }
  let data;
  try {
    data = JSON.parse(readFileSync(join(SEEDS_DIR, file), "utf8"));
  } catch (error) {
    failures.push(`${path}: invalid JSON (${error.message})`);
    continue;
  }
  const result = schema.safeParse(data);
  if (!result.success) {
    for (const issue of result.error.issues.slice(0, 20)) {
      failures.push(`${path}: /${issue.path.join("/")} ${issue.message}`);
    }
  }
}
for (const name of registered) {
  failures.push(`packages/api/seeds/schemas.ts: seedSchemas["${name}"] has no packages/api/seeds/${name}.json`);
}

if (failures.length) {
  console.log("✗ seed-validate: seed authorities do not match their Zod schemas:");
  for (const failure of failures) console.log(`  ${failure}`);
  process.exit(1);
}
console.log(`✓ seed-validate: ${seedFiles.length} seed file(s) valid`);
