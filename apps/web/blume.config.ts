import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "blume";
import { script } from "blume/analytics";
import { vercel } from "blume/deploy";
import { custom, filesystem } from "blume/sources";

import { contentIndexMarkdown } from "./components/content/index-markdown";
import { LINK, SITE, UMAMI_WEBSITE_ID } from "./constants";
import { heroiconsIntegration } from "./integration";
import {
  categoriesSource,
  collectionsSource,
  iconsSource,
} from "./lib/icons-source";
import {
  categoriesMarkdown,
  categoryMarkdown,
  collectionMarkdown,
  homeMarkdown,
  iconMarkdown,
  LLMS_DETAILS,
  libraryMarkdown,
  pricingMarkdown,
  sponsorMarkdown,
  contactMarkdown,
} from "./lib/llms";

// Allo (allo-font, OFL) for text: one variable file for every upright weight,
// and a drawn oblique per weight. Blume takes the range as "100..900"; the
// Blume patch (patches/blume.patch) hands it to Astro as "100 900", which is
// how Astro reads a range, so the preload matches the file.
const alloFonts = path.join(
  path.dirname(
    createRequire(import.meta.url).resolve("allo-font/package.json")
  ),
  "fonts/webfonts"
);

const OBLIQUES = [
  "Thin",
  "ExtraLight",
  "Light",
  "",
  "Medium",
  "SemiBold",
  "Bold",
  "ExtraBold",
  "Black",
];

// Paper Mono (paper.design/mono, OFL) for code and small labels: its variable
// file, vendored in fonts/paper-mono since it isn't published as a package.
const PAPER_MONO = {
  name: "Paper Mono",
  fallback: "mono" as const,
  variants: [
    {
      src: fileURLToPath(
        new URL("fonts/paper-mono/PaperMono-Variable.woff2", import.meta.url)
      ),
      weight: "100..800",
      style: "normal" as const,
    },
  ],
};

const ALLO = {
  name: "Allo",
  fallback: "sans" as const,
  variants: [
    {
      src: path.join(alloFonts, "AlloVariable.woff2"),
      weight: "100..900",
      style: "normal" as const,
    },
    ...OBLIQUES.map((weight, index) => ({
      src: path.join(alloFonts, `Allo-${weight}Oblique.woff2`),
      weight: (index + 1) * 100,
      style: "italic" as const,
    })),
  ],
};

export default defineConfig({
  title: SITE.NAME,
  description: SITE.DESCRIPTION.LONG,
  theme: {
    accent: "#8b5cf6",
    background: { light: "#f5f5f5", dark: "#171717" },
    mode: "system",
    fonts: { display: ALLO, body: ALLO, mono: PAPER_MONO },
  },
  content: {
    // Pages written by hand live in content/ (the library is
    // content/icons/index.mdx); each icon's page, the category pages and the
    // collection pages are built from the icon catalog by custom sources.
    sources: [
      filesystem({ root: "content" }),
      custom(iconsSource()),
      custom(categoriesSource()),
      custom(collectionsSource()),
    ],
  },
  // Blume's index (Orama, the default) powers the header's ⌘K menu
  // (components/command-menu.tsx) for docs and site pages; its own search
  // button lives in the header this site replaces. Icon and category pages
  // stay out of the index: the menu finds icons by name from the catalog.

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
  // Umami: pageviews and the custom events in lib/analytics.ts; also feeds
  // the sponsor page's live pageviews (/api/stats).
  analytics: [
    script({
      src: "https://cloud.umami.is/script.js",
      strategy: "defer",
      attributes: { "data-website-id": UMAMI_WEBSITE_ID },
    }),
  ],
  agents: {
    llmsTxt: { details: LLMS_DETAILS },
    markdownComponents: {
      HomePage: homeMarkdown,
      IconPage: libraryMarkdown,
      IconDetailPage: ({ props }) => iconMarkdown(String(props.name)),
      CategoryPage: ({ props }) => categoryMarkdown(String(props.category)),
      CategoriesPage: categoriesMarkdown,
      CollectionPage: ({ props }) =>
        collectionMarkdown(String(props.collection)),
      PricingPage: pricingMarkdown,
      SponsorPage: sponsorMarkdown,
      ContactPage: contactMarkdown,
      ContentIndex: ({ props, children }) =>
        contentIndexMarkdown(
          fileURLToPath(new URL("content", import.meta.url)),
          String(props.kind),
          children
        ),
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
  // The Pro docs have no overview page: /docs/pro opens on licence keys. The
  // Pro shadcn registry is a section of the shadcn registry page.
  redirects: [
    { from: "/rss.xml", to: "/changelog/rss.xml" },
    { from: "/docs/pro", to: "/docs/pro/licence-keys" },
    {
      from: "/docs/pro/shadcn",
      to: "/docs/getting-started/shadcn-registry#pro-icons",
    },
  ],
  // Server output for the v0 and stats endpoints; every page stays prerendered.
  deployment: vercel({ site: SITE.URL }),
  integrations: [heroiconsIntegration()],
});
