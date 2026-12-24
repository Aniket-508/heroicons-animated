import { defineMeta } from "blume";

// No overview page: /docs/pro redirects to licence keys (blume.config.ts). The
// Pro shadcn registry is the "Pro icons" section of the shadcn registry page.
export default defineMeta({
  title: "Pro",
  icon: "sparkles",
  pages: ["licence-keys", "cli", "mcp", "npm", "skill"],
});
