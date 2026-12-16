import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import type { AstroIntegration } from "astro";

// Request-time routes Blume has no content for. Absolute entrypoints, since the
// Astro project Blume generates lives in `.blume/`, not beside this file.
const ROUTES = [
  { pattern: "/api/open-in-v0", entrypoint: "./endpoints/open-in-v0.ts" },
  { pattern: "/api/stats", entrypoint: "./endpoints/stats.ts" },
  { pattern: "/api/checkout", entrypoint: "./endpoints/checkout.ts" },
  // The Pro licence check, email sign-in, account, member badges and the
  // licensed-only art bundles live with the Pro library in the private repo;
  // they exist only when scripts/pull-pro.mjs has pulled that into `pro/`.
  { pattern: "/api/pro/licence", entrypoint: "./pro/endpoints/licence.ts" },
  { pattern: "/api/pro/login", entrypoint: "./pro/endpoints/login.ts" },
  { pattern: "/api/pro/account", entrypoint: "./pro/endpoints/account.ts" },
  { pattern: "/api/pro/badge", entrypoint: "./pro/endpoints/badge.ts" },
  { pattern: "/api/pro/bundle", entrypoint: "./pro/endpoints/bundle.ts" },
  { pattern: "/api/pro/webhook", entrypoint: "./pro/endpoints/webhook.ts" },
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
