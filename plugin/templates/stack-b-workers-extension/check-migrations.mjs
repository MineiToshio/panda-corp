// Migration drift stage (stack-b-workers-extension). Managed VERBATIM as .pandacorp/check-migrations.mjs
// and conformance-checked by /pandacorp:upgrade. Replaces the down-migration test for D1 (no downs).
//
// Contract: the Drizzle schema (`schema:` in packages/api/drizzle.config.ts) and the Wrangler D1
// migrations in packages/api/migrations/NNNN_*.sql (drizzle-kit `out`) must describe the same database.
//   1. snapshot drift — `drizzle-kit generate` against a COPY of migrations/ must produce no new
//      migration (the schema changed without a migration, or meta/ is stale).
//   2. empty → N — applying every migration in order to an empty SQLite database must succeed and
//      yield exactly the schema drizzle-kit generates from scratch (tables, columns, types,
//      nullability, defaults, keys, indexes, foreign keys). A hand-edited migration that drifts is RED.
//   3. N-1 → N — migrations 1..N-1, then representative rows in every table, then migration N must
//      succeed without losing rows of any table that still exists. Rows come from
//      migrations/fixtures/<migration N-1 file name> when present (project-owned SQL), otherwise one
//      synthetic row per table. A deliberate loss is declared in migration N with
//      `-- pandacorp:allow-data-loss <table>`.
// No drizzle-orm dependency anywhere in packages/* = N/A (printed). Exit 0 green, 1 red, 2 broken setup.
// Uses node:sqlite (Node >= 22.5) as the SQLite engine: same SQL dialect as D1, no server, no state.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";

process.removeAllListeners("warning");
const { DatabaseSync } = await import("node:sqlite");

const API = resolve("packages/api");
const MIGRATIONS = join(API, "migrations");
const IGNORED_TABLE = /^(sqlite_|d1_|_cf_)/;

function hasDrizzle() {
  if (!existsSync("packages")) return false;
  return readdirSync("packages").some((pkg) => {
    const manifest = join("packages", pkg, "package.json");
    if (!existsSync(manifest)) return false;
    const json = JSON.parse(readFileSync(manifest, "utf8"));
    return Boolean({ ...json.dependencies, ...json.devDependencies }["drizzle-orm"]);
  });
}

function fail(lines) {
  console.log("✗ migration-drift:");
  for (const line of lines) console.log(`  ${line}`);
  process.exit(1);
}

if (!hasDrizzle()) {
  console.log("✓ migration-drift: no drizzle-orm dependency in packages/* (N/A: no relational schema)");
  process.exit(0);
}
const configPath = join(API, "drizzle.config.ts");
if (!existsSync(configPath)) fail(["packages/api/drizzle.config.ts is missing (drizzle-orm is a dependency)"]);
const schemaMatch = /schema:\s*["'`]([^"'`]+)["'`]/.exec(readFileSync(configPath, "utf8"));
if (!schemaMatch) fail(["packages/api/drizzle.config.ts: no literal `schema: \"<path>\"` entry to check against"]);
const schemaPath = schemaMatch[1];
if (!existsSync(join(API, schemaPath))) fail([`packages/api/drizzle.config.ts schema path does not exist: ${schemaPath}`]);
if (!existsSync(MIGRATIONS)) fail(["packages/api/migrations/ is missing (drizzle-orm is a dependency)"]);

const migrationFiles = readdirSync(MIGRATIONS)
  .filter((name) => /^\d{4}_.+\.sql$/.test(name))
  .sort();
if (migrationFiles.length === 0) fail(["packages/api/migrations/ has no NNNN_*.sql migration"]);

const scratch = mkdtempSync(join(tmpdir(), "pandacorp-migrations-"));
process.on("exit", () => rmSync(scratch, { recursive: true, force: true }));

// drizzle-kit prefixes `out` with "./" internally, so it must be relative to the package directory.
function drizzleGenerate(outDir, extra = []) {
  const result = spawnSync(
    "pnpm",
    ["exec", "drizzle-kit", "generate", "--dialect", "sqlite", "--schema", schemaPath, "--out", relative(API, outDir), ...extra],
    { cwd: API, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 120_000 },
  );
  if (result.status !== 0) {
    console.log(result.stdout, result.stderr);
    console.log("✗ migration-drift: drizzle-kit generate failed (exit 2, setup broken)");
    process.exit(2);
  }
  return readdirSync(outDir).filter((name) => name.endsWith(".sql")).sort();
}

const sql = (file) => readFileSync(file, "utf8").replaceAll("--> statement-breakpoint", "");

// 1. Snapshot drift.
const copy = join(scratch, "copy");
cpSync(MIGRATIONS, copy, { recursive: true });
const after = drizzleGenerate(copy);
const added = after.filter((name) => !migrationFiles.includes(name));
if (added.length) {
  fail([
    "the Drizzle schema differs from the latest migration snapshot — generate and commit a migration:",
    ...added.map((name) => `pending migration: ${name}`),
  ]);
}

function describe(db) {
  const shape = {};
  const tables = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
    .all()
    .map((row) => row.name)
    .filter((name) => !IGNORED_TABLE.test(name));
  for (const table of tables) {
    const q = (pragma) => db.prepare(`PRAGMA ${pragma}(${JSON.stringify(table)})`).all();
    shape[table] = {
      columns: q("table_info").map((c) => ({
        name: c.name,
        type: String(c.type).toLowerCase(),
        notnull: c.notnull,
        dflt: c.dflt_value,
        pk: c.pk,
      })),
      indexes: q("index_list")
        .filter((i) => !String(i.name).startsWith("sqlite_autoindex"))
        .map((i) => ({ name: i.name, unique: i.unique, cols: db.prepare(`PRAGMA index_info(${JSON.stringify(i.name)})`).all().map((c) => c.name) }))
        .sort((a, b) => a.name.localeCompare(b.name)),
      foreignKeys: q("foreign_key_list")
        .map((f) => ({ table: f.table, from: f.from, to: f.to, onDelete: f.on_delete }))
        .sort((a, b) => `${a.from}${a.table}`.localeCompare(`${b.from}${b.table}`)),
    };
  }
  return shape;
}

function apply(db, files) {
  for (const file of files) {
    try {
      db.exec(sql(join(MIGRATIONS, file)));
    } catch (error) {
      return `${file}: ${error.message}`;
    }
  }
  return null;
}

// 2. Empty → N.
const applied = new DatabaseSync(":memory:");
applied.exec("PRAGMA foreign_keys = ON");
const applyError = apply(applied, migrationFiles);
if (applyError) fail([`empty → N: migration failed on an empty database: ${applyError}`]);
const fresh = join(scratch, "fresh");
const [fullSql] = drizzleGenerate(fresh, ["--name", "full"]);
const expected = new DatabaseSync(":memory:");
expected.exec(sql(join(fresh, fullSql)));
const want = JSON.stringify(describe(expected), null, 1);
const got = JSON.stringify(describe(applied), null, 1);
if (want !== got) {
  const diff = [];
  const w = JSON.parse(want);
  const g = JSON.parse(got);
  for (const table of new Set([...Object.keys(w), ...Object.keys(g)])) {
    if (JSON.stringify(w[table]) !== JSON.stringify(g[table])) {
      diff.push(`table ${table}: schema ${JSON.stringify(w[table] ?? null)}`);
      diff.push(`table ${table}: migrations ${JSON.stringify(g[table] ?? null)}`);
    }
  }
  fail(["empty → N: applying every migration does not reproduce the Drizzle schema:", ...diff]);
}

// 3. N-1 → N.
if (migrationFiles.length >= 2) {
  const last = migrationFiles.at(-1);
  const previous = migrationFiles.at(-2);
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = ON");
  const priorError = apply(db, migrationFiles.slice(0, -1));
  if (priorError) fail([`N-1 → N: migrations up to ${previous} failed: ${priorError}`]);
  const fixture = join(MIGRATIONS, "fixtures", previous);
  if (existsSync(fixture)) {
    try {
      db.exec(readFileSync(fixture, "utf8"));
    } catch (error) {
      fail([`N-1 → N: representative rows packages/api/migrations/fixtures/${previous} failed: ${error.message}`]);
    }
  } else {
    const shape = describe(db);
    const inserted = new Set();
    const order = Object.keys(shape);
    for (let pass = 0; pass < order.length && inserted.size < order.length; pass++) {
      for (const table of order) {
        if (inserted.has(table)) continue;
        const { columns, foreignKeys } = shape[table];
        if (foreignKeys.some((fk) => fk.table !== table && !inserted.has(fk.table))) continue;
        const values = columns.map((col) => {
          const fk = foreignKeys.find((f) => f.from === col.name);
          if (fk) return db.prepare(`SELECT ${JSON.stringify(fk.to ?? "rowid")} AS v FROM ${JSON.stringify(fk.table)} LIMIT 1`).get()?.v ?? null;
          if (col.type.includes("int")) return 1;
          if (col.type.includes("real") || col.type.includes("floa") || col.type.includes("doub") || col.type.includes("num")) return 1.5;
          if (col.type.includes("blob")) return new Uint8Array([0]);
          return "x";
        });
        const names = columns.map((c) => JSON.stringify(c.name)).join(", ");
        try {
          db.prepare(`INSERT INTO ${JSON.stringify(table)} (${names}) VALUES (${columns.map(() => "?").join(", ")})`).run(...values);
        } catch (error) {
          fail([
            `N-1 → N: cannot synthesize a representative row for ${table} (${error.message});`,
            `add project-owned rows in packages/api/migrations/fixtures/${previous}`,
          ]);
        }
        inserted.add(table);
      }
    }
  }
  const counts = {};
  for (const table of Object.keys(describe(db))) {
    counts[table] = db.prepare(`SELECT COUNT(*) AS n FROM ${JSON.stringify(table)}`).get().n;
  }
  const lastSql = readFileSync(join(MIGRATIONS, last), "utf8");
  const allowed = new Set([...lastSql.matchAll(/--\s*pandacorp:allow-data-loss\s+(\S+)/g)].map((m) => m[1]));
  const lastError = apply(db, [last]);
  if (lastError) fail([`N-1 → N: ${lastError} (on a database holding representative rows)`]);
  const surviving = describe(db);
  const lost = [];
  for (const [table, before] of Object.entries(counts)) {
    if (!surviving[table] || allowed.has(table)) continue;
    const now = db.prepare(`SELECT COUNT(*) AS n FROM ${JSON.stringify(table)}`).get().n;
    if (now < before) lost.push(`${table}: ${before} → ${now} rows (declare "-- pandacorp:allow-data-loss ${table}" in ${last} if intended)`);
  }
  if (lost.length) fail([`N-1 → N: ${last} lost rows:`, ...lost]);
}

console.log(
  `✓ migration-drift: ${migrationFiles.length} migration(s); schema ↔ snapshot ↔ applied SQL agree${migrationFiles.length >= 2 ? "; N-1 → N keeps rows" : ""}`,
);
