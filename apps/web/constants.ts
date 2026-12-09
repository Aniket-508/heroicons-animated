const SITE = {
  NAME: "heroicons-animated",
  URL: "https://www.heroicons-animated.com",
  OG_IMAGE: "/og.png",
  /** Licences, privacy and refunds; the legal pages name it too. */
  EMAIL: "hello@heroicons-animated.com",
  AUTHOR: {
    NAME: "Aniket Pawar",
    TWITTER: "@alaymanguy",
    GITHUB: "Aniket-508",
  },
  DESCRIPTION: {
    LONG: "Free open-source library of beautifully animated icons for React, Vue, Svelte, Solid, Angular, React Native, Preact, Astro, Hono, vanilla JS, SwiftUI, Jetpack Compose, and Flutter. Built with Motion and Heroicons. Copy-paste ready, MIT licensed, fully customizable SVG icons with smooth animations.",
    SHORT:
      "Free animated icons library. Smooth Motion-powered Heroicons across every major framework. MIT licensed, copy-paste ready.",
  },
  KEYWORDS: [
    "animated icons",
    "react icons",
    "motion icons",
    "heroicons",
    "heroicons animated",
    "animated heroicons",
    "heroicons react",
    "svg icons",
    "animated svg",
    "react components",
    "icon library",
    "open source icons",
    "framer motion icons",
    "animated react components",
    "free icons",
    "MIT license icons",
    "copy paste icons",
    "tailwind icons",
    "nextjs icons",
  ],
} as const;

const LINK = {
  TWITTER: "https://x.com/alaymanguy",
  PORTFOLIO: "https://www.aniketpawar.com",
  GITHUB: "https://github.com/Aniket-508/heroicons-animated",
  HEROICONS: "https://heroicons.com",
  MOTION: "https://motion.dev",
  LICENSE: "https://github.com/Aniket-508/heroicons-animated/blob/main/LICENSE",
  SPONSOR: "https://github.com/sponsors/Aniket-508",
  VERCEL_OSS:
    "https://vercel.com/blog/vercel-open-source-program-winter-2026-cohort#heroicons-animated",
} as const;

const PACKAGE_MANAGER = {
  PNPM: "pnpm",
  NPM: "npm",
  YARN: "yarn",
  BUN: "bun",
} as const;

// Placeholder prices until launch pricing is set (plans/website-revamp.md).
const PRICING = {
  PERSONAL: 34.99,
  TEAM: 95.99,
  TEAM_SEATS: 5,
  EXTRA_SEAT: 12.79,
} as const;

// Dodo Payments static checkout links for the Pro products (brand
// "heroicons-animated"). Team is pay-what-you-want with $95.99 as its
// minimum, so the pricing page passes the price for the chosen seats.
const CHECKOUT = {
  PERSONAL: "pdt_0Ntjakv4Z9Nu6aMuywkyL",
  TEAM: "pdt_0Ntjakx7TivyRbZ4yQzEd",
} as const;

/** Where a Pro purchase starts; buyers land in the icon library after paying. */
const checkoutUrl = (product: string, amount?: number) => {
  const params = new URLSearchParams({ redirect_url: `${SITE.URL}/icons` });
  if (amount !== undefined) {
    params.set("paymentAmount", amount.toFixed(2));
  }
  return `https://checkout.dodopayments.com/buy/${product}?${params.toString()}`;
};

// What Pro holds, for the landing and pricing copy. The art itself is never
// in this repo; these are its counts.
const PRO = {
  ICONS: 2740,
  /** Icons drawn beyond Heroicons, in Heroicons' style. */
  NEW_ICONS: 2424,
  STYLES: ["outline", "solid", "duostroke", "duosolid", "contrast", "glass"],
  /** Corner variants: standard (rounded) and sharp. */
  CORNERS: ["standard", "sharp"],
  /** Copy formats in the Pro library, TypeScript variants included. */
  FORMATS: 15,
} as const;

// Platforms with a heroicons-animated package, besides the plain SVG files.
const FRAMEWORKS = [
  "React",
  "Vue",
  "Svelte",
  "Solid",
  "Angular",
  "Preact",
  "Astro",
  "React Native",
  "Hono",
  "Vanilla JS",
  "SwiftUI",
  "Jetpack Compose",
  "Flutter",
] as const;

export {
  CHECKOUT,
  checkoutUrl,
  FRAMEWORKS,
  LINK,
  PACKAGE_MANAGER,
  PRICING,
  PRO,
  SITE,
};
