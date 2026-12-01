import { strict as assert } from "node:assert";
import { stripTypeScriptTypes } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  jsActionExpression,
  prototypeFile,
  prototypeUrl,
} from "../templates/stack-b-workers-extension/e2e/_oracle-route.ts";

const prototype = "docs/design/prototype/prototype.html";
const prototypeHref = pathToFileURL(resolve(prototype)).href;

assert.equal(prototypeUrl("#a", prototype, ""), `${prototypeHref}#a`);
assert.equal(prototypeUrl("#a", prototype, "?demo=off"), `${prototypeHref}?demo=off#a`);
assert.equal(prototypeUrl("#a", prototype, "?text=a%20b"), `${prototypeHref}?text=a%20b#a`);
console.log("✓ hash routes preserve the configured query byte for byte");

// The two pre-BL-0348 functions are copied verbatim. Strip their TS annotations to run them in Node.
const legacySource = `
/** The repository-relative file a prototype route renders (main prototype or a mock file). */
function prototypeFile(route: string): string {
  return route.startsWith("#") ? ORACLE.prototype : (route.split("#")[0] ?? route);
}

function prototypeUrl(route: string): string {
  if (route.startsWith("#")) {
    return \`\${pathToFileURL(resolve(ORACLE.prototype)).href}\${ORACLE.query}\${route}\`;
  }
  const [file = route, hash] = route.split("#");
  return \`\${pathToFileURL(resolve(file)).href}\${hash ? \`#\${hash}\` : ""}\`;
}
`;
const legacyOracle = { prototype, query: "" };
const legacy = new Function(
  "ORACLE",
  "resolve",
  "pathToFileURL",
  `${stripTypeScriptTypes(legacySource)}\nreturn { prototypeFile, prototypeUrl };`,
)(legacyOracle, resolve, pathToFileURL);

const legacyRoutes = [
  "#a",
  "#a?b",
  "mock.html",
  "mock.html#",
  "mock.html#landing",
  "mock.html#a#b",
  "mock.html?x=1#landing",
  "",
];
for (const baseQuery of ["", "?demo=off", "demo=off"]) {
  legacyOracle.query = baseQuery;
  for (const route of legacyRoutes) {
    const scenario = `route=${JSON.stringify(route)} baseQuery=${JSON.stringify(baseQuery)}`;
    assert.equal(prototypeFile(route, prototype), legacy.prototypeFile(route), scenario);
    assert.equal(prototypeUrl(route, prototype, baseQuery), legacy.prototypeUrl(route), scenario);
  }
}
console.log("✓ all 24 legacy route and base-query combinations match the prior implementation");

assert.equal(
  prototypeUrl("?store=CL#x", prototype, "?demo=off&store=AR"),
  `${prototypeHref}?demo=off&store=CL#x`,
);
assert.equal(prototypeUrl("?store=CL", prototype, ""), `${prototypeHref}?store=CL`);
assert.equal(
  prototypeUrl("?store=CL&store=PE&mode=full#x", prototype, "?demo=off&store=AR&store=BR"),
  `${prototypeHref}?demo=off&store=CL&store=PE&mode=full#x`,
);
assert.equal(prototypeFile("?store=CL#x", prototype), prototype);
console.log("✓ query routes merge, override and append parameters");

const statements = "const value = await Promise.resolve(42);\nreturn value;";
assert.equal(jsActionExpression(statements), `(async () => {\n${statements}\n})()`);
assert.throws(() => jsActionExpression(""), /non-empty string of statements/);
assert.throws(() => jsActionExpression(" \n\t"), /non-empty string of statements/);
console.log("✓ js actions wrap async statements and reject empty input");
console.log("✓ visual oracle route tests passed");
