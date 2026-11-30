// Builds the Worker static assets (public pages) into public/, served by wrangler `assets`.
import { cpSync, mkdirSync } from "node:fs";

mkdirSync(new URL("../public/", import.meta.url), { recursive: true });
cpSync(new URL("./index.html", import.meta.url), new URL("../public/index.html", import.meta.url));
