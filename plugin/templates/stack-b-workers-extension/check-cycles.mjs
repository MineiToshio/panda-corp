// Circular-dependency stage (stack-b-workers-extension). Managed VERBATIM as .pandacorp/check-cycles.mjs
// and conformance-checked by /pandacorp:upgrade; verify.sh's `madge` gate runs it.
//
// Why not the madge CLI: on a pnpm workspace the CLI cannot resolve TypeScript path aliases (WXT's
// `@/…`) or workspace subpath exports (`@scope/shared/verdict`), and with TypeScript 7 its
// `--ts-config` reader has no JS API to call. Unresolved imports are SKIPPED, so every cycle that
// passes through an alias is invisible while the gate prints "No circular dependency found".
// This script runs madge's API once per package with an explicit resolution map:
//   - the package's own tsconfig `paths` (following `extends`), made absolute;
//   - every workspace package's `exports` (name + subpath → source file).
// RED on any cycle, AND on any skipped import that is local by construction (relative, an alias
// of the package, or a workspace package name): an unresolved local edge means the graph is
// incomplete, so "no cycle" would be unproven. Virtual/builtin modules (`cloudflare:*`, `node:*`)
// and third-party packages are outside the graph by design. Exit 0 green, 1 red.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";

const ROOT = process.cwd();
const require = createRequire(join(ROOT, "package.json"));
const madge = require("madge");

const readJsonc = (path) =>
  JSON.parse(
    readFileSync(path, "utf8")
      .replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (_m, str) => str ?? "")
      .replace(/,(\s*[}\]])/g, "$1"),
  );

function tsconfigPaths(file, seen = new Set()) {
  if (!existsSync(file) || seen.has(file)) return {};
  seen.add(file);
  const config = readJsonc(file);
  const bases = [config.extends ?? []].flat().filter((e) => e.startsWith("."));
  const inherited = Object.assign({}, ...bases.map((e) => tsconfigPaths(resolve(dirname(file), e.endsWith(".json") ? e : `${e}.json`), seen)));
  const own = config.compilerOptions?.paths ?? {};
  const base = resolve(dirname(file), config.compilerOptions?.baseUrl ?? ".");
  const absolute = Object.fromEntries(Object.entries(own).map(([k, targets]) => [k, targets.map((t) => resolve(base, t))]));
  return { ...inherited, ...absolute };
}

const packages = existsSync("packages")
  ? readdirSync("packages").filter((p) => existsSync(join("packages", p, "package.json")) && existsSync(join("packages", p, "src")))
  : [];
if (packages.length === 0) {
  console.log("✗ madge: no packages/*/src to analyse (the workspace layout is missing)");
  process.exit(1);
}

const workspacePaths = {};
const workspaceNames = [];
for (const pkg of packages) {
  const manifest = JSON.parse(readFileSync(join("packages", pkg, "package.json"), "utf8"));
  if (!manifest.name) continue;
  workspaceNames.push(manifest.name);
  const exportsField = typeof manifest.exports === "string" ? { ".": manifest.exports } : (manifest.exports ?? {});
  for (const [subpath, target] of Object.entries(exportsField)) {
    const file = typeof target === "string" ? target : (target?.import ?? target?.default);
    if (typeof file !== "string") continue;
    const key = subpath === "." ? manifest.name : `${manifest.name}${subpath.slice(1)}`;
    workspacePaths[key] = [resolve("packages", pkg, file)];
  }
}

const failures = [];
let files = 0;
for (const pkg of packages) {
  const aliases = tsconfigPaths(resolve("packages", pkg, "tsconfig.json"));
  const paths = { ...aliases, ...workspacePaths };
  const aliasPrefixes = Object.keys(aliases).map((k) => k.replace(/\*$/, ""));
  const result = await madge(join("packages", pkg, "src"), {
    baseDir: ROOT,
    fileExtensions: ["ts", "tsx"],
    excludeRegExp: [/\.d\.ts$/],
    tsConfig: { compilerOptions: { baseUrl: ROOT, paths } },
  });
  files += Object.keys(result.obj()).length;
  for (const cycle of result.circular()) failures.push(`cycle: ${cycle.join(" → ")} → ${cycle[0]}`);
  for (const skipped of result.warnings().skipped) {
    const local =
      skipped.startsWith(".") ||
      aliasPrefixes.some((prefix) => prefix && skipped.startsWith(prefix)) ||
      workspaceNames.some((name) => skipped === name || skipped.startsWith(`${name}/`));
    if (local) failures.push(`packages/${pkg}: unresolved local import '${skipped}' (cycle graph incomplete)`);
  }
}

if (failures.length) {
  console.log("✗ madge: circular dependencies or unresolved local edges:");
  for (const failure of failures) console.log(`  ${failure}`);
  process.exit(1);
}
console.log(`✓ madge: no circular dependency in ${files} file(s) across ${packages.length} package(s), aliases and workspace exports resolved`);
