import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const checker = fileURLToPath(new URL('./check-preflight-drift.sh', import.meta.url));

function runWithBugFrontmatter(edit) {
  const root = mkdtempSync(join(realpathSync(tmpdir()), 'preflight-drift-'));
  try {
    for (const skill of ['bug', 'iterate', 'implement', 'new-version', 'release', 'sync']) {
      const dir = join(root, 'plugin', 'skills', skill);
      mkdirSync(dir, { recursive: true });
      const source = readFileSync(new URL(`../skills/${skill}/SKILL.md`, import.meta.url), 'utf8');
      writeFileSync(join(dir, 'SKILL.md'), skill === 'bug' ? edit(source) : source);
    }
    const result = spawnSync('bash', [checker, root], {
      encoding: 'utf8',
      env: { ...process.env, GIT_CEILING_DIRECTORIES: dirname(root) },
    });
    assert.ifError(result.error);
    return result;
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('preflight accepts the unmodified internal skills', () => {
  const result = runWithBugFrontmatter(source => source);
  assert.equal(result.status, 0, result.stderr);
});

for (const [name, declaration] of [
  ['quoted duplicate visibility', 'user-invocable: false\n"user-invocable": true'],
  ['escaped duplicate visibility', 'user-invocable: false\n"user\\u002dinvocable": true'],
  ['plain duplicate visibility', 'user-invocable: false\nuser-invocable: false'],
  ['quoted visibility key', '"user-invocable": false'],
  ['string visibility value', 'user-invocable: "false"'],
  ['explicit public visibility', 'user-invocable: true'],
  ['non-YAML whitespace around the value', 'user-invocable: false\u00a0'],
  ['merged visibility', 'user-invocable: false\n<<: {user-invocable: true}'],
  ['alternate YAML line break', 'user-invocable: false\nextra: text\u0085user-invocable: true'],
]) {
  test(`preflight rejects ${name}`, () => {
    const result = runWithBugFrontmatter(source => source.replace('user-invocable: false', declaration));
    assert.equal(result.status, 1, result.stdout + result.stderr);
    assert.match(result.stderr, /DRIFT: bug\/SKILL\.md.*frontmatter/);
  });
}
