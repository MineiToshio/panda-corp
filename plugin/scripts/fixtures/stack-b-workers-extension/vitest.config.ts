import { pandacorpWorkspaceVitest } from "./.pandacorp/vitest-policy.ts";

export default pandacorpWorkspaceVitest({
  workers: ["packages/api/vitest.config.ts"],
  node: [
    { name: "shared", root: "packages/shared" },
    { name: "extension", root: "packages/extension" },
  ],
});
