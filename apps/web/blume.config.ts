import { createRequire } from "node:module";
import path from "node:path";

import { defineConfig } from "blume";
import { script, vercel as vercelAnalytics } from "blume/analytics";
import { vercel } from "blume/deploy";
import { custom, filesystem } from "blume/sources";

import { LINK, SITE } from "./constants";
import { heroiconsIntegration } from "./integration";
import { categoriesSource, iconsSource } from "./lib/icons-source";
import {
  categoriesMarkdown,
  categoryMarkdown,
  homeMarkdown,
  iconMarkdown,
  LLMS_DETAILS,
  libraryMarkdown,
  pricingMarkdown,
  sponsorMarkdown,
  contactMarkdown,
} from "./lib/llms";

// Goeist ships its variable fonts as files only (no package export for them),
// so locate them beside the installed package's manifest. Weight ranges are
// space-separated ("100 900", as in CSS): Astro reads "100..900" as weight 100,
// so Blume's 400/500/600 preload filter would match no file and the page would
// swap fonts after first paint.
const goeistAssets = path.join(
  path.dirname(createRequire(import.meta.url).resolve("goeist/package.json")),
  "assets"
);

const goeistFamily = (
  name: string,
  dir: string,
  file: string,
  fallback: "sans" | "mono"
) => ({
  name,
  fallback,
  variants: [
    {
      src: path.join(goeistAssets, dir, `${file}-Variable.woff2`),
      weight: "100 900",
      style: "normal" as const,
    },
    {
      src: path.join(goeistAssets, dir, `${file}-Italic-Variable.woff2`),
      weight: "100 900",
      style: "italic" as const,
    },
  ],
});

const GOEIST_SANS = goeistFamily("Goeist", "goeist-sans", "Goeist", "sans");
const GOEIST_MONO = goeistFamily(
  "Goeist Mono",
  "goeist-mono",
  "GoeistMono",
  "mono"
);

export default defineConfig({
  title: SITE.NAME,
  description: SITE.DESCRIPTION.LONG,
  theme: {
    accent: "#8b5cf6",
    background: { light: "#f5f5f5", dark: "#171717" },
    mode: "system",
    fonts: { display: GOEIST_SANS, body: GOEIST_SANS, mono: GOEIST_MONO },
  },
  content: {
    // Pages written by hand live in content/ (the library is
    // content/icons/index.mdx); each icon's page and the category pages are
    // built from the icon catalog by custom sources.
    sources: [
      filesystem({ root: "content" }),
      custom(iconsSource()),
      custom(categoriesSource()),
    ],
  },
  // The site's own icon search (the /icons library) replaces Blume's search.
  search: false,
  // Each tab owns its section: `/docs` lists only the docs pages in its
  // sidebar, and changelog entries, posts and comparisons stay out of it.
  navigation: {
    tabs: [
      { label: "Docs", path: "/docs", icon: "book-open" },
      { label: "Changelog", path: "/changelog", icon: "history" },
      { label: "Blog", path: "/blog", icon: "newspaper" },
      { label: "Compare", path: "/compare", icon: "scale" },
    ],
  },
  changelog: {
    title: "Changelog",
    description:
      "Every heroicons-animated release, newest first, from the packages to the site and Pro.",
  },
  analytics: [
    script({
      src: "https://cloud.umami.is/script.js",
      strategy: "defer",
      attributes: { "data-website-id": "44fee883-c580-4bb0-a818-5df02b4b4005" },
    }),
    // Also feeds the sponsor page's live pageviews (/api/stats).
    vercelAnalytics(),
  ],
  agents: {
    llmsTxt: { details: LLMS_DETAILS },
    markdownComponents: {
      HomePage: homeMarkdown,
      IconPage: libraryMarkdown,
      IconDetailPage: ({ props }) => iconMarkdown(String(props.name)),
      CategoryPage: ({ props }) => categoryMarkdown(String(props.category)),
      CategoriesPage: categoriesMarkdown,
      PricingPage: pricingMarkdown,
      SponsorPage: sponsorMarkdown,
      ContactPage: contactMarkdown,
    },
  },
  seo: {
    og: { image: SITE.OG_IMAGE },
    metatags: { keywords: SITE.KEYWORDS.join(", ") },
    organization: {
      name: SITE.NAME,
      logo: `${SITE.URL}${SITE.OG_IMAGE}`,
      sameAs: [LINK.GITHUB, LINK.TWITTER],
    },
    software: {
      name: SITE.NAME,
      description: SITE.DESCRIPTION.LONG,
      license: LINK.LICENSE,
      price: 0,
      sameAs: [LINK.GITHUB],
    },
    x: { handle: SITE.AUTHOR.TWITTER, creator: SITE.AUTHOR.TWITTER },
  },
  // The old site's feed lived at /rss.xml; the changelog's feed replaces it.
  redirects: [{ from: "/rss.xml", to: "/changelog/rss.xml" }],
  // Server output for the v0 and stats endpoints; every page stays prerendered.
  deployment: vercel({ site: SITE.URL }),
  integrations: [heroiconsIntegration()],
});
