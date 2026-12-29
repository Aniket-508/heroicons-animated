import { defineConfig } from "blume";
import { script } from "blume/analytics";
import { vercel } from "blume/deploy";
import { custom, filesystem } from "blume/sources";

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

// Astro downloads these from Fontsource at build time and serves them from this
// site. Each is one variable file per subset, asked for by its full range.
const HEADING_FONT = {
  name: "Parkinsans",
  provider: "fontsource" as const,
  weights: ["300..800"],
};

const BODY_FONT = {
  name: "Inter",
  provider: "fontsource" as const,
  weights: ["100..900"],
};

const MONO_FONT = {
  name: "Paper Mono",
  provider: "fontsource" as const,
  fallback: "mono" as const,
  weights: ["100..800"],
};

export default defineConfig({
  title: SITE.NAME,
  description: SITE.DESCRIPTION.LONG,
  theme: {
    accent: "#8b5cf6",
    background: { light: "#f5f5f5", dark: "#171717" },
    mode: "system",
    fonts: { display: HEADING_FONT, body: BODY_FONT, mono: MONO_FONT },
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
