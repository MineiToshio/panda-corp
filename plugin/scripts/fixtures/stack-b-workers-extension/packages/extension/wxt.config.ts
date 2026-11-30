import preact from "@preact/preset-vite";
import { defineConfig } from "wxt";

// The e2e build (mode "e2e") talks to the local `wrangler dev`; production talks to the real API.
export default defineConfig({
  srcDir: "src",
  vite: () => ({ plugins: [preact()] }),
  manifest: ({ mode }) => ({
    name: "Fixture Panda",
    description: "Harness fixture extension.",
    permissions: ["storage"],
    host_permissions:
      mode === "e2e"
        ? ["https://www.buscalibre.cl/*", "http://127.0.0.1/*"]
        : ["https://www.buscalibre.cl/*"],
  }),
});
