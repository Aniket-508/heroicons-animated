import { readFileSync } from "node:fs";

// package.json sits one level above both `src/` (tests) and `dist/` (the
// published build), so the version is read from the one place it is set.
const manifest = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf-8")
) as { version: string };

export const VERSION = manifest.version;
