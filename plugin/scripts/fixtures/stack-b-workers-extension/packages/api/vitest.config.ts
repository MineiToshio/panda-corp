import { join } from "node:path";
import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import { defineProject } from "vitest/config";
import { pandacorpWorkersOptions } from "../../.pandacorp/vitest-policy.ts";

export default defineProject(async () => {
  const migrations = await readD1Migrations(join(import.meta.dirname, "migrations"));
  return {
    plugins: [
      cloudflareTest(
        pandacorpWorkersOptions({
          wrangler: { configPath: join(import.meta.dirname, "wrangler.jsonc") },
          miniflare: { bindings: { TEST_MIGRATIONS: migrations } },
        }),
      ),
    ],
    test: { name: "api", setupFiles: ["./test/applyMigrations.ts"] },
  };
});
