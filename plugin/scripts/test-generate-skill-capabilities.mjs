#!/usr/bin/env node
// test-generate-skill-capabilities.mjs — regression suite for generate-skill-capabilities.mjs.
// The generator projects each SKILL.md's `user-invocable` frontmatter into skill-capabilities.json.
// A YAML inline comment (`user-invocable: false # internal`) must be read as `false`, the same way
// check-preflight-drift.sh's YAML reader reads it; it used to be projected as user_invocable: true.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = realpathSync(mkdtempSync(path.join(tmpdir(), "gen-skill-caps-")));
try {
  mkdirSync(path.join(root, "plugin/scripts"), { recursive: true });
  mkdirSync(path.join(root, "plugin/runtime"), { recursive: true });
  copyFileSync(path.join(here, "generate-skill-capabilities.mjs"), path.join(root, "plugin/scripts/generate-skill-capabilities.mjs"));
  writeFileSync(path.join(root, "plugin/runtime/skill-runtime-policy.json"), JSON.stringify({ defaults: { claude: {}, codex: {} }, overrides: {} }));
  const cases = {
    "plain-false": "false",
    "commented-false": "false # internal",
    "tab-commented-false": "false\t# internal",
    "commented-true": "true # public",
    "hash-in-value": "false#not-a-comment",
  };
  for (const [slug, value] of Object.entries(cases)) {
    mkdirSync(path.join(root, "plugin/skills", slug), { recursive: true });
    writeFileSync(path.join(root, "plugin/skills", slug, "SKILL.md"), `---\nname: ${slug}\nuser-invocable: ${value}\n---\n\nbody\n`);
  }
  mkdirSync(path.join(root, "plugin/skills", "absent"), { recursive: true });
  writeFileSync(path.join(root, "plugin/skills", "absent", "SKILL.md"), "---\nname: absent\n---\n");

  execFileSync(process.execPath, [path.join(root, "plugin/scripts/generate-skill-capabilities.mjs")], { stdio: "pipe" });
  const matrix = JSON.parse(readFileSync(path.join(root, "plugin/runtime/skill-capabilities.json"), "utf8"));
  const got = Object.fromEntries(matrix.skills.map((s) => [s.slug, s.user_invocable]));
  assert.deepEqual(got, {
    "absent": true,
    "commented-false": false,
    "commented-true": true,
    "hash-in-value": true, // YAML: `#` without preceding whitespace is part of the scalar, not a comment
    "plain-false": false,
    "tab-commented-false": false,
  });
  console.log("test-generate-skill-capabilities: OK");
} finally {
  rmSync(root, { recursive: true, force: true });
}
