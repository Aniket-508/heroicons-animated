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
  VERCEL_OSS:
    "https://vercel.com/blog/vercel-open-source-program-winter-2026-cohort#heroicons-animated",
} as const;

const PACKAGE_MANAGER = {
  PNPM: "pnpm",
  NPM: "npm",
  YARN: "yarn",
  BUN: "bun",
} as const;

// Regular prices, in USD, one payment. Dodo charges these; the launch code
// below takes LAUNCH.PERCENT_OFF off them for the first LAUNCH.LIMIT buyers.
const PRICING = {
  PERSONAL: 79,
  TEAM: 199,
  TEAM_SEATS: 5,
  EXTRA_SEAT: 29,
} as const;

// The launch offer: one Dodo discount code for both Pro plans, limited to the
// first 50 licences. 37.97% off makes Personal exactly $49. /api/checkout
// applies it while uses remain; /api/launch reports how many do.
const LAUNCH = {
  CODE: "LAUNCH50",
  DISCOUNT_ID: "dsc_0Nu4YxSCDIzLOOwD9jclB",
  LIMIT: 50,
  PERCENT_OFF: 37.97,
} as const;

/** A regular price with the launch code applied, rounded to the cent as Dodo does. */
const launchPrice = (regular: number) =>
  Math.round(regular * (100 - LAUNCH.PERCENT_OFF)) / 100;

/**
 * Where a Pro purchase starts: /api/checkout opens a Dodo checkout for the
 * plan (and Team's seats) with the launch code applied while it lasts.
 */
const proCheckoutUrl = (plan: "personal" | "team", seats?: number) =>
  `/api/checkout?plan=${plan}${seats === undefined ? "" : `&seats=${seats}`}`;

// Dodo Payments products (brand "heroicons-animated"). Team is
// pay-what-you-want with its 5-seat price as the minimum, so checkout passes
// the price for the chosen seats. The sponsor tiers are monthly subscriptions
// opened through static links.
const CHECKOUT = {
  PERSONAL: "pdt_0Ntjakv4Z9Nu6aMuywkyL",
  TEAM: "pdt_0Ntjakx7TivyRbZ4yQzEd",
  SPONSOR_DIAMOND: "pdt_0NtmKqpyr1VrGHjwXsU7e",
  SPONSOR_GOLD: "pdt_0NtmKqrshxb6uOO9ktCgW",
  SPONSOR_SILVER: "pdt_0NtmKqtrrdoDE6KlLayK1",
} as const;

/**
 * Where a purchase starts. Buyers land on `returnPath` after paying: the icon
 * library for Pro, where the licence key from the URL unlocks it.
 */
const checkoutUrl = (
  product: string,
  amount?: number,
  returnPath = "/icons"
) => {
  const params = new URLSearchParams({
    redirect_url: `${SITE.URL}${returnPath}`,
  });
  if (amount !== undefined) {
    params.set("paymentAmount", amount.toFixed(2));
  }
  return `https://checkout.dodopayments.com/buy/${product}?${params.toString()}`;
};

// Sponsorship: monthly tiers.
const SPONSOR = {
  TIERS: [
    {
      id: "diamond",
      name: "Diamond",
      price: 150,
      description: "For companies that want to lead the list.",
      product: CHECKOUT.SPONSOR_DIAMOND,
      perks: [
        "Largest logo on the sponsors page",
        "Largest logo on the home page",
        "Largest logo in the README",
        "Shoutout on X",
        "Direct line for feedback and icon requests",
      ],
    },
    {
      id: "gold",
      name: "Gold",
      price: 75,
      description: "Steady support, front and centre.",
      product: CHECKOUT.SPONSOR_GOLD,
      perks: [
        "Larger logo on the sponsors page",
        "Logo on the home page",
        "Larger logo in the README",
        "Shoutout on X",
      ],
    },
    {
      id: "silver",
      name: "Silver",
      price: 25,
      description: "For small teams and solo makers.",
      product: CHECKOUT.SPONSOR_SILVER,
      perks: ["Logo in the README", "Listed on the sponsors page"],
    },
  ],
} as const;

// Vercel Web Analytics, read by /api/stats for the sponsor page.
const VERCEL_PROJECT = {
  ID: "prj_ebfPadE2OjgJbLaUKFXeDy5hfIid",
  TEAM_ID: "team_1Eu3uQveMlBXY6vdEvP3yBvY",
} as const;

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
  LAUNCH,
  launchPrice,
  LINK,
  PACKAGE_MANAGER,
  PRICING,
  PRO,
  proCheckoutUrl,
  SITE,
  SPONSOR,
  VERCEL_PROJECT,
};
