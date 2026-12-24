import { ICONS } from "@heroicons-animated/catalog";
import { CheckIcon, MinusIcon } from "@heroicons/react/24/outline";
import type { ReactNode } from "react";

import { Faq } from "@/components/faq";
import { useHovered } from "@/components/home/cta-links";
import { FinalCta } from "@/components/home/final-cta";
import { SectionHeading } from "@/components/home/section-heading";
import { HoverIcon } from "@/components/hover-icon";
import { PricingTable } from "@/components/pricing-table";
import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";
import { Digits } from "@/components/ui/digits";
import { FRAMEWORKS, PRICING, PRO } from "@/constants";

/** What Pro adds, product by product, each linking to where it lives. */
const INCLUDED = [
  {
    body: `${PRO.NEW_ICONS.toLocaleString("en-US")} new icons drawn in Heroicons' style, for ${PRO.ICONS.toLocaleString("en-US")} in all. Duostroke, duosolid, contrast and glass beside outline and solid, and every icon with sharp corners too.`,
    href: "/icons",
    icon: "squares-2x2",
    name: "Library",
    points: [
      `${PRO.NEW_ICONS.toLocaleString("en-US")} extra icons`,
      `${PRO.STYLES.length} styles`,
      "Sharp corners",
    ],
  },
  {
    body: "An agent skill that draws new icons in Heroicons' style with our animation conventions, audits and aligns the icons you have, and traces references into clean SVG.",
    href: "/skill",
    icon: "paint-brush",
    name: "Skill",
    points: ["Draws new icons", "Audits and aligns", "Traces references"],
  },
  {
    body: "Your key unlocks every Pro icon in the MCP server, so Claude Code, Cursor or VS Code can search them and add them to your project in any style.",
    href: "/mcp",
    icon: "command-line",
    name: "MCP",
    points: ["Pro icons for agents", "Local or hosted", "Adds files for you"],
  },
  {
    body: "Add Pro icons from the terminal, install the -pro packages from a private npm registry, pull them through the shadcn CLI, or download every icon as an offline archive.",
    href: "/docs/pro/licence-keys",
    icon: "cube",
    name: "Tooling",
    points: [
      "CLI",
      "Private npm registry",
      "shadcn registry",
      "Offline archives",
    ],
  },
  {
    body: "A numbered member pass that's yours to share, and every icon, style and sound added later, with no renewal.",
    href: "/account",
    icon: "identification",
    name: "Membership",
    points: ["Member pass", "Lifetime updates", "Commercial use"],
  },
];

const IncludedCard = ({
  href,
  icon,
  name,
  body,
  points,
}: (typeof INCLUDED)[number]) => {
  const { hovered, handlers } = useHovered();

  return (
    <a
      className="bg-card shadow-raised hover:shadow-floating flex flex-col rounded-3xl p-6 transition-shadow"
      href={href}
      {...handlers}
    >
      <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
        <HoverIcon className="size-5" name={icon} playing={hovered} />
      </span>
      <h3 className="mt-5 font-sans text-lg font-medium">{name}</h3>
      <p className="text-muted-foreground mt-2 flex-1 font-sans text-sm">
        {body}
      </p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {points.map((point) => (
          <li key={point}>
            <Badge className="h-6 px-2.5" variant="secondary">
              {point}
            </Badge>
          </li>
        ))}
      </ul>
    </a>
  );
};

const Included = () => (
  <section className="view-container py-24">
    <SectionHeading
      description="One key unlocks the Library, the Skill and the MCP server, and the tools around them. The CLI, the registries and the MCP server serve the free icons without a key, so you can set them up before you buy."
      eyebrow="What Pro includes"
      muted="One key."
      title="Everything we make."
    />
    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {INCLUDED.map((product) => (
        <IncludedCard key={product.name} {...product} />
      ))}
    </div>
  </section>
);

type Cell = boolean | ReactNode;

/** Free against Pro, row by row, in groups. */
const COMPARISON: { group: string; rows: [string, Cell, Cell][] }[] = [
  {
    group: "Library",
    rows: [
      [
        "Animated Heroicons",
        <Digits key="free">{ICONS.length}</Digits>,
        <Digits key="pro">{ICONS.length}</Digits>,
      ],
      [
        "New icons in Heroicons' style",
        false,
        <Digits key="pro">{PRO.NEW_ICONS.toLocaleString("en-US")}</Digits>,
      ],
      ["Styles", "Outline, solid", `All ${PRO.STYLES.length}`],
      ["Corners", "Standard", "Standard and sharp"],
      ["A sound for every icon", true, true],
      [
        "Frameworks",
        `${FRAMEWORKS.length} and SVG`,
        `${FRAMEWORKS.length} and SVG`,
      ],
    ],
  },
  {
    group: "Agents",
    rows: [
      ["MCP server", "Free icons", "Every icon"],
      ["Icon-design skill", false, true],
    ],
  },
  {
    group: "Tooling",
    rows: [
      ["CLI", "Free icons", "Every icon"],
      ["shadcn registry", "Free icons", "Every icon"],
      ["Private npm registry", false, true],
      ["Offline archives", false, true],
    ],
  },
  {
    group: "Licence",
    rows: [
      ["Licence", "MIT", "Pro, one payment"],
      ["Commercial and client work", true, true],
      ["Member pass", false, true],
      ["Future icons, styles and sounds", "Free icons", true],
    ],
  },
];

const CellValue = ({ value }: { value: Cell }) => {
  if (value === true) {
    return (
      <CheckIcon
        aria-label="Included"
        className="text-primary mx-auto size-4"
      />
    );
  }
  if (value === false) {
    return (
      <MinusIcon
        aria-label="Not included"
        className="text-muted-foreground mx-auto size-4"
      />
    );
  }
  return value;
};

const Comparison = () => (
  <section className="view-container scroll-mt-24 py-24" id="compare">
    <SectionHeading
      center
      description="Everything free stays free. Pro adds the rest."
      muted="side by side."
      title="Free and Pro,"
    />
    <div className="bg-secondary/60 mx-auto max-w-[880px] rounded-3xl p-1.5">
      <div className="bg-card shadow-raised overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[520px] font-sans text-sm">
          <thead>
            <tr>
              <td className="w-1/2 px-6 py-5">
                <span className="sr-only">Feature</span>
              </td>
              <th
                className="w-1/4 px-4 py-5 text-center font-medium"
                scope="col"
              >
                Free
                <span className="text-muted-foreground block font-mono text-xs font-normal">
                  $0
                </span>
              </th>
              <th
                className="w-1/4 px-4 py-5 text-center font-medium"
                scope="col"
              >
                Pro
                <span className="text-primary block font-mono text-xs font-normal">
                  ${PRICING.PRO} once
                </span>
              </th>
            </tr>
          </thead>
          {COMPARISON.map(({ group, rows }) => (
            <tbody key={group}>
              <tr>
                <th
                  className="bg-muted/60 text-muted-foreground px-6 py-2 text-left font-mono text-xs font-normal uppercase"
                  colSpan={3}
                  scope="colgroup"
                >
                  {group}
                </th>
              </tr>
              {rows.map(([label, free, pro]) => (
                <tr className="border-t first:border-t-0" key={label}>
                  <th className="px-6 py-3 text-left font-normal" scope="row">
                    {label}
                  </th>
                  <td className="text-muted-foreground px-4 py-3 text-center">
                    <CellValue value={free} />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <CellValue value={pro} />
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  </section>
);

const PricingPage = () => (
  <div className="not-prose" data-site-page>
    <section className="view-container pt-16 pb-12 sm:pt-24">
      <SectionHeading
        as="h1"
        center
        className="mb-14"
        description={
          <>
            The animated outline and solid Heroicons, each with its sound, are
            free and MIT licensed. Pro adds{" "}
            <Digits>{PRO.NEW_ICONS.toLocaleString("en-US")}</Digits> new icons,
            every style, sharp corners, the skill and the MCP server, for one
            payment of <Digits>${PRICING.PRO}</Digits>.
          </>
        }
        muted="Pro, once."
        title="Free forever."
      />
      <PricingTable />
    </section>
    <Included />
    <Comparison />
    <Faq />
    <FinalCta />
    <SiteFooter />
  </div>
);

export { PricingPage };
