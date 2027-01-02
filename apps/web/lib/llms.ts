// Agent-facing Markdown: the llms.txt details block and the `.md` mirrors of
// the home page (`<HomePage />`), the library (`<IconPage />`), the icon and
// category pages (`<IconDetailPage />`, `<CategoryPage />`, `<CategoriesPage />`),
// the collection pages (`<CollectionPage />`),
// the pricing page (`<PricingPage />`) and the sponsor page
// (`<SponsorPage />`), wired through `agents.markdownComponents` in
// blume.config.ts. Imported by the config, so
// imports stay relative (jiti does not apply the `@/` alias).

import { CATEGORIES, ICONS } from "@heroicons-animated/catalog";

import {
  checkoutUrl,
  FRAMEWORKS,
  LINK,
  PRICING,
  REGULAR_PRICING,
  PRO,
  SITE,
  SPONSOR,
} from "../constants";
import { COLLECTIONS } from "./collections";
import { CONTACT_TOPICS } from "./contact";
import { FAQ } from "./faq";
import { reactComponentName } from "./kebab-to-pascal";
import {
  categoryDetail,
  collectionDetail,
  iconDetail,
  siteCategories,
  titleOf,
} from "./site-icons";

const INSTALL = `\`\`\`bash
npm install @heroicons-animated/react motion
\`\`\``;

const COPY_PASTE = `\`\`\`bash
npx shadcn@latest add "${SITE.URL}/r/{icon-name}.json"
\`\`\`

Replace {icon-name} with the desired icon name (kebab-case).`;

const FAQ_MARKDOWN = FAQ.map(
  (item) => `### ${item.question}\n\n${item.answer}`
).join("\n\n");

const PRICING_MARKDOWN = `| Plan | Price | For |
| --- | --- | --- |
| Free | $0, MIT | ${ICONS.length} Heroicons animated in outline and solid, each with its sound; ${FRAMEWORKS.length} frameworks and plain SVG |
| Personal | $${PRICING.PERSONAL} once at launch ($${REGULAR_PRICING.PERSONAL} after) | One person: ${PRO.ICONS} icons with sound, the Pro styles and sharp corners |
| Team | $${PRICING.TEAM} once at launch ($${REGULAR_PRICING.TEAM} after) | ${PRICING.TEAM_SEATS} seats, +$${PRICING.EXTRA_SEAT} per extra seat at launch ($${REGULAR_PRICING.EXTRA_SEAT} after) |

One payment, no subscription.`;

// The llms.txt spec reserves headings for the link sections that follow, so
// the details block is paragraphs, lists, and code only.
const LLMS_DETAILS = `${SITE.NAME} is an open-source (MIT License) collection of ${ICONS.length} smooth animated Heroicons, each with its sound, for ${FRAMEWORKS.length} frameworks and plain SVG.

- Website: ${SITE.URL}
- Icon library: ${SITE.URL}/icons
- GitHub: ${LINK.GITHUB}
- Author: ${SITE.AUTHOR.TWITTER} (${LINK.TWITTER})
- Packages: one per framework, \`@heroicons-animated/<framework>\` (react, vue, svelte, solid, angular, preact, astro, hono, core, static and more): ${SITE.URL}/docs/frameworks

Install the package for your framework, for example React:

${INSTALL}

\`\`\`tsx
import { BeakerIcon } from '@heroicons-animated/react'

export default function App() {
  return <BeakerIcon className="size-6" />
}
\`\`\`

Or copy a single icon into your project with the shadcn CLI:

${COPY_PASTE}

Each icon has a dedicated page at ${SITE.URL}/icons/{icon-name}. MIT licensed, free for personal and commercial use. Contributions welcome: ${LINK.GITHUB}/blob/main/CONTRIBUTING.md`;

const homeMarkdown = (): string => `# ${SITE.NAME}

> Beautifully animated Heroicons for ${FRAMEWORKS.length} frameworks and plain SVG

${SITE.NAME} is an open-source (MIT License) collection of ${ICONS.length} animated icons built with Motion and Heroicons.

- Browse all icons: ${SITE.URL}/icons
- Pricing: ${SITE.URL}/pricing
- License: ${SITE.URL}/license
- GitHub: ${LINK.GITHUB}
- Sponsor: ${SITE.URL}/sponsor

## Installation

${INSTALL}

## Copy-paste via CLI

${COPY_PASTE}

## Styles

- Outline: free, animated
- Solid: free, animated
- Duostroke, duosolid, contrast and glass: Pro, in standard or sharp corners

## Frameworks

${FRAMEWORKS.map((framework) => `- ${framework}`).join("\n")}
- Plain SVG

## Pricing

${PRICING_MARKDOWN}

## FAQ

${FAQ_MARKDOWN}

## Author

${SITE.AUTHOR.NAME} - ${LINK.TWITTER}`;

const libraryMarkdown = (): string => {
  const sections = CATEGORIES.map((category) => {
    const icons = ICONS.filter((icon) => icon.category === category.id);
    return `## ${category.label} (${icons.length})

${icons
  .map(
    (icon) =>
      `- [${icon.name}](${SITE.URL}/icons/${icon.name}) - Keywords: ${icon.keywords.slice(0, 5).join(", ")}`
  )
  .join("\n")}`;
  }).filter((section) => !section.includes("(0)"));

  return `# Icons

> All ${ICONS.length} free animated ${SITE.NAME} icons, by category

${sections.join("\n\n")}`;
};

/** A list item linking an icon's page. */
const iconLink = ({ name }: { name: string }) =>
  `- [${titleOf(name)}](${SITE.URL}/icons/${name})`;

const iconMarkdown = (slug: string): string | null => {
  const icon = iconDetail(slug);

  if (!icon) {
    return null;
  }

  const componentName = reactComponentName(slug);
  const usage = icon.pro
    ? `## Use it

A Pro icon: unlock Pro (${SITE.URL}/pricing), then copy it as SVG or code for your framework in the library: ${SITE.URL}/icons?icon=${slug}`
    : `## Installation

${INSTALL}

\`\`\`tsx
import { ${componentName} } from '@heroicons-animated/react'

export default function App() {
  return <${componentName} className="size-6" />
}
\`\`\`

### Copy-paste via CLI

\`\`\`bash
npx shadcn@latest add "${SITE.URL}/r/${slug}.json"
\`\`\``;

  return `# ${icon.title} icon

> Animated ${slug.replaceAll("-", " ")} icon${icon.pro ? " in Heroicons' style (Pro)" : ", free and MIT licensed"}

## Overview

- **Name**: ${icon.title}
- **Slug**: ${slug}
- **Category**: [${icon.category.label}](${SITE.URL}/categories/${icon.category.id})
- **Page URL**: ${SITE.URL}/icons/${slug}
- **License**: ${icon.pro ? "Pro license" : "MIT"}

## Keywords

${icon.keywords.map((keyword) => `- ${keyword}`).join("\n")}

${usage}

## Related icons

${icon.related.length > 0 ? icon.related.map(iconLink).join("\n") : "None."}

## Links

- [All ${icon.category.label} icons](${SITE.URL}/categories/${icon.category.id})
- [Icon library](${SITE.URL}/icons)
- [License](${SITE.URL}/license)`;
};

const categoryMarkdown = (id: string): string | null => {
  const category = categoryDetail(id);
  return category
    ? `# ${category.label} icons

> ${category.count} animated ${category.label.toLowerCase()} icons

${category.icons.map(({ name, pro }) => `- [${titleOf(name)}](${SITE.URL}/icons/${name})${pro ? " (Pro)" : ""}`).join("\n")}

Open them in the library: ${SITE.URL}/icons?category=${id}`
    : null;
};

const collectionMarkdown = (id: string): string | null => {
  const collection = COLLECTIONS.find((candidate) => candidate.id === id);
  if (!collection) {
    return null;
  }
  const { icons } = collectionDetail(collection);
  return `# ${collection.label} icons

> ${icons.length} animated ${collection.label} icons in Heroicons' style: ${collection.highlights}

${icons.map(({ name, pro }) => `- [${titleOf(name)}](${SITE.URL}/icons/${name})${pro ? " (Pro)" : ""}`).join("\n")}`;
};

const categoriesMarkdown = (): string => `# Icon categories

${siteCategories()
  .map(
    ({ id, label, count }) =>
      `- [${label}](${SITE.URL}/categories/${id}) (${count} icons)`
  )
  .join("\n")}`;

const pricingMarkdown = (): string => `# Pricing

> The animated outline and solid icons, each with its sound, are free and MIT licensed. Pro adds ${PRO.NEW_ICONS} new icons with sound, duostroke, duosolid, contrast and glass styles, and sharp corners, for one payment.

${PRICING_MARKDOWN}

## FAQ

${FAQ_MARKDOWN}`;

const sponsorMarkdown = (): string => `# Sponsor ${SITE.NAME}

> Your support keeps ${SITE.NAME} free and open source. The free icons are MIT licensed for personal and commercial use, and stay that way.

## Monthly tiers

Billed monthly in USD until you cancel.

${SPONSOR.TIERS.map((tier) => `### ${tier.name}, $${tier.price}/month\n\n${tier.perks.map((perk) => `- ${perk}`).join("\n")}\n\nCheckout: ${checkoutUrl(tier.product, undefined, `/sponsor?tier=${tier.id}`)}`).join("\n\n")}

## Other ways to help

- Star the repo: ${LINK.GITHUB}
- Contribute icons or fixes: ${LINK.GITHUB}/blob/main/CONTRIBUTING.md
- Follow on X: ${LINK.TWITTER}`;

const contactMarkdown = (): string => `# Contact

> Questions, icon requests, Pro and licenses, sponsorship, press and brand, or bug reports.

Write to ${SITE.EMAIL}, or use the form at ${SITE.URL}/contact. Pick a topic with \`?topic=\`:

${CONTACT_TOPICS.map((topic) => `- ${topic.label}: ${SITE.URL}/contact?topic=${topic.id}`).join("\n")}

Bugs in the open-source packages can also go to GitHub: ${LINK.GITHUB}/issues`;

export {
  categoriesMarkdown,
  categoryMarkdown,
  collectionMarkdown,
  contactMarkdown,
  homeMarkdown,
  iconMarkdown,
  LLMS_DETAILS,
  libraryMarkdown,
  pricingMarkdown,
  sponsorMarkdown,
};
