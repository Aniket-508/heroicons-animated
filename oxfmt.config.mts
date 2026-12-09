import { defineConfig } from "oxfmt";
import ultracite from "ultracite/oxfmt";

export default defineConfig({
  ...ultracite,
  astro: true,
  ignorePatterns: [
    ...ultracite.ignorePatterns,
    // Generator output (scripts/gen-*.ts), rewritten on every run.
    "packages/*/src/icons/**",
    "packages/svelte/src/lib/icons/**",
    // Blume MDX: oxfmt joins `:::` callout lines and edits code fences.
    "**/*.mdx",
  ],
});
