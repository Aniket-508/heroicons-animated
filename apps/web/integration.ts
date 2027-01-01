import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import type { AstroIntegration } from "astro";

// Request-time routes Blume has no content for. Absolute entrypoints, since the
// Astro project Blume generates lives in `.blume/`, not beside this file.
const ROUTES = [
  { pattern: "/api/open-in-v0", entrypoint: "./endpoints/open-in-v0.ts" },
  { pattern: "/api/stats", entrypoint: "./endpoints/stats.ts" },
  { pattern: "/api/checkout", entrypoint: "./endpoints/checkout.ts" },
  { pattern: "/api/contact", entrypoint: "./endpoints/contact.ts" },
  // The Pro licence check, email sign-in, account, member badges and the
  // licensed-only art bundles live with the Pro library in the private repo;
  // they exist only when scripts/pull-pro.mjs has pulled that into `pro/`.
  { pattern: "/api/pro/licence", entrypoint: "./pro/endpoints/licence.ts" },
  { pattern: "/api/pro/login", entrypoint: "./pro/endpoints/login.ts" },
  { pattern: "/api/pro/account", entrypoint: "./pro/endpoints/account.ts" },
  { pattern: "/api/pro/badge", entrypoint: "./pro/endpoints/badge.ts" },
  { pattern: "/api/pro/bundle", entrypoint: "./pro/endpoints/bundle.ts" },
  { pattern: "/api/pro/webhook", entrypoint: "./pro/endpoints/webhook.ts" },
  { pattern: "/api/pro/key", entrypoint: "./pro/endpoints/key.ts" },
  { pattern: "/api/pro/archive", entrypoint: "./pro/endpoints/archive.ts" },
  { pattern: "/api/pro/skill", entrypoint: "./pro/endpoints/skill.ts" },
  // The machine API for the CLI and agents, the Pro shadcn registry, the
  // hosted MCP server and the npm registry of the `-pro` packages. Nothing in
  // public/ sits under /r/pro/, so the registry route can't shadow a file.
  { pattern: "/api/v1/icons", entrypoint: "./pro/endpoints/icons.ts" },
  { pattern: "/api/v1/icons/[name]", entrypoint: "./pro/endpoints/icon.ts" },
  {
    pattern: "/api/v1/categories",
    entrypoint: "./pro/endpoints/categories.ts",
  },
  { pattern: "/api/v1/whoami", entrypoint: "./pro/endpoints/whoami.ts" },
  {
    pattern: "/r/pro/[item].json",
    entrypoint: "./pro/endpoints/registry-item.ts",
  },
  // /mcp itself is the MCP product page.
  { pattern: "/api/mcp", entrypoint: "./pro/endpoints/mcp.ts" },
  { pattern: "/api/npm/[...path]", entrypoint: "./pro/endpoints/npm.ts" },
].filter((route) =>
  existsSync(fileURLToPath(new URL(route.entrypoint, import.meta.url)))
);

const heroiconsIntegration = (): AstroIntegration => ({
  name: "heroicons-animated",
  hooks: {
    "astro:config:setup": ({ injectRoute, updateConfig }) => {
      // Blume's dev dependency scan fails under pnpm, so the React renderer's
      // CommonJS `react-dom/client` would reach the browser unbundled and
      // every island would fail to hydrate. Pre-bundle it explicitly.
      updateConfig({
        vite: { optimizeDeps: { include: ["react-dom/client"] } },
      });
      for (const route of ROUTES) {
        injectRoute({
          pattern: route.pattern,
          entrypoint: fileURLToPath(new URL(route.entrypoint, import.meta.url)),
          prerender: false,
        });
      }
    },
  },
});

export { heroiconsIntegration };
