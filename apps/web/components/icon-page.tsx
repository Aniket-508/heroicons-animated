import type { ComponentType } from "react";

import { IconLibrary } from "@/components/icon-library";
import { SiteFooter } from "@/components/site-footer";

// The Pro library, when `pnpm site` in the Pro repo has pulled it into
// `pro/` (see scripts/pull-pro.mjs); otherwise the free one.
const pulled = import.meta.glob<{ IconLibrary: ComponentType }>(
  "../pro/library.tsx",
  { eager: true }
);
const ProLibrary = Object.values(pulled)[0]?.IconLibrary;

/**
 * The /icons library. What it shows (category, icon, search, settings) lives
 * in the query string; each icon also has its own page at `/icons/<name>`.
 */
const IconPage = () => (
  <div className="not-prose" data-site-page>
    {ProLibrary ? <ProLibrary /> : <IconLibrary />}
    {/* Under the library, which fills the viewport from `lg`: scroll past it. */}
    <SiteFooter />
  </div>
);

export { IconPage };
