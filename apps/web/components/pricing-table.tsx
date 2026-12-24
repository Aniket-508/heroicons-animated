import { ICONS } from "@heroicons-animated/catalog";
import {
  ArchiveBoxArrowDownIcon,
  ArrowPathIcon,
  BriefcaseIcon,
  CodeBracketIcon,
  CommandLineIcon,
  CubeIcon,
  IdentificationIcon,
  PaintBrushIcon,
  ScaleIcon,
  ServerStackIcon,
  SparklesIcon,
  SpeakerWaveIcon,
  Square2StackIcon,
  SquaresPlusIcon,
  SwatchIcon,
} from "@heroicons/react/24/outline";
import type { Format } from "@number-flow/react";
import { useEffect, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";

import { useHovered } from "@/components/home/cta-links";
import { SectionHeading } from "@/components/home/section-heading";
import { HoverIcon } from "@/components/hover-icon";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { NumberFlow } from "@/components/ui/number-flow";
import { Raised } from "@/components/ui/raised";
import { FRAMEWORKS, PRICING, PRO, PRO_CHECKOUT_URL } from "@/constants";
import { cn } from "@/lib/utils";

/** "$49", "$1,012", "$4.50": as NumberFlow draws them, so widths reserved from it match. */
const priceFormat = (value: number): Format => ({
  currency: "USD",
  maximumFractionDigits: 2,
  minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  style: "currency",
});

/**
 * A plan's price in NumberFlow: it counts up from $0 the first time it
 * scrolls into view, then rolls to every new price.
 */
const PlanPrice = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const format = priceFormat(value);

  return (
    // A block of its own, so the observer has a box to see, as wide as the
    // final price from the start: the note beside it stays put as the digits
    // count up from $0.
    <span
      className="inline-block font-mono text-4xl tabular-nums"
      ref={ref}
      style={{
        minWidth: `${new Intl.NumberFormat("en-US", format).format(value).length}ch`,
      }}
    >
      <NumberFlow
        format={format}
        // "$49" in every browser locale, not "US$ 49".
        locales="en-US"
        value={seen ? value : 0}
      />
    </span>
  );
};

type Feature = {
  icon: ComponentType<{ className?: string }>;
  text: ReactNode;
};

// Free is everything open: the Heroicons, animated in outline and solid, with
// their sounds. Pro is everything drawn and built on top of that.
const FREE: Feature[] = [
  {
    icon: SparklesIcon,
    text: `${ICONS.length} Heroicons, animated in outline and solid`,
  },
  { icon: SpeakerWaveIcon, text: "A sound for each of them" },
  {
    icon: CodeBracketIcon,
    text: `${FRAMEWORKS.length} frameworks and plain SVG`,
  },
  { icon: CommandLineIcon, text: "shadcn registry, CLI and MCP server" },
  { icon: ScaleIcon, text: "MIT licence, open source" },
];

const PRO_FEATURES: Feature[] = [
  {
    icon: SquaresPlusIcon,
    text: `${PRO.NEW_ICONS.toLocaleString("en-US")} new icons in Heroicons' style, with sound`,
  },
  {
    icon: SwatchIcon,
    text: `${PRO.STYLES.length} styles: duostroke, duosolid, contrast and glass too`,
  },
  { icon: Square2StackIcon, text: "Standard and sharp corners" },
  { icon: PaintBrushIcon, text: "The icon-design skill for your agent" },
  { icon: ServerStackIcon, text: "Pro icons in the MCP server" },
  { icon: CubeIcon, text: "CLI, private npm and shadcn registries" },
  { icon: ArchiveBoxArrowDownIcon, text: "Offline archives of every icon" },
  { icon: IdentificationIcon, text: "Your member pass" },
  { icon: ArrowPathIcon, text: "Every future icon, style and sound" },
  { icon: BriefcaseIcon, text: "Commercial use, client work included" },
];

/** The row above each plan's button: one height in every plan, so the buttons line up. */
const OPTION_ROW =
  "bg-secondary/60 flex h-9 items-center justify-between gap-2 rounded-xl px-4 font-sans text-sm";

/** A plan card: name, price, an optional option row and a button, its features in the tray below. */
const Plan = ({
  name,
  description,
  price,
  priceNote,
  lead,
  features,
  badge,
  action,
  option,
}: {
  name: string;
  description: string;
  price: number;
  /** A word after the price. */
  priceNote?: string;
  lead: string;
  features: Feature[];
  /** Set on the plan to point out: a label over it, and a ring. */
  badge?: string;
  action: ReactNode;
  /** The row above the button, one line tall. */
  option?: ReactNode;
}) => (
  <Raised
    caption={
      <>
        <p className="text-muted-foreground mb-3">{lead}</p>
        <ul className="flex flex-col gap-3">
          {features.map(({ icon: Icon, text }) => (
            <li className="flex items-start gap-3" key={String(text)}>
              <Icon
                aria-hidden="true"
                className="text-primary mt-0.5 size-4 shrink-0"
              />
              {text}
            </li>
          ))}
        </ul>
      </>
    }
    captionClassName="text-foreground block px-6 pt-6 pb-5 font-sans text-sm"
    className={cn(badge && "bg-primary/15")}
    panelClassName={cn(
      "flex-none gap-0 px-7 py-7",
      badge &&
        "ring-primary shadow-[0_24px_48px_-24px_color-mix(in_oklab,var(--color-primary),transparent_40%)] ring-2"
    )}
  >
    {badge && (
      <Badge className="absolute -top-3 left-1/2 h-6 -translate-x-1/2 px-3">
        {badge}
      </Badge>
    )}
    <CardHeader className="px-0">
      <CardTitle className="text-lg font-normal">
        <h3>{name}</h3>
      </CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="px-0">
      {/* One row, fixed in height: the price's box changes when NumberFlow
          takes over from the server text (it sets its own line height and
          digit masks), and a free height would let the card grow or shrink
          by a pixel or two as it did. */}
      <p className="mt-6 flex h-10 flex-nowrap items-baseline gap-x-1.5">
        <PlanPrice value={price} />
        {priceNote && (
          <span className="text-muted-foreground font-mono text-xs">
            {priceNote}
          </span>
        )}
      </p>
      <div className="mt-6 flex flex-col gap-2">
        {option}
        {action}
      </div>
    </CardContent>
  </Raised>
);

const BUY = "w-full";

/** The line of terms under a row of plans. */
const PlanFootnote = ({ children }: { children: ReactNode }) => (
  <p className="text-muted-foreground text-center font-mono text-xs">
    {children}
  </p>
);

const FootnoteLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <a className="hover:text-foreground underline underline-offset-4" href={href}>
    {children}
  </a>
);

/** A plan's button: its animated icon plays while it is pointed at. */
const PlanButton = ({
  href,
  icon,
  outline = false,
  children,
}: {
  href: string;
  icon: string;
  outline?: boolean;
  children: ReactNode;
}) => {
  const { hovered, handlers } = useHovered();
  return (
    <a
      className={cn(
        buttonVariants({
          size: "lg",
          variant: outline ? "outline" : "default",
        }),
        BUY
      )}
      href={href}
      {...handlers}
    >
      <HoverIcon className="size-4" name={icon} playing={hovered} />
      {children}
    </a>
  );
};

const PricingTable = () => (
  <div className="mx-auto flex max-w-[880px] flex-col gap-6">
    <div className="grid items-start gap-4 pt-4 md:grid-cols-2">
      <Plan
        action={
          <PlanButton href="/icons" icon="squares-2x2" outline>
            Browse free icons
          </PlanButton>
        }
        description="For everyone, forever."
        features={FREE}
        lead="Everything open source:"
        name="Free"
        option={
          <p className={OPTION_ROW}>
            No sign-up, no key
            <span className="text-muted-foreground font-mono text-xs">MIT</span>
          </p>
        }
        price={0}
        priceNote="forever"
      />
      <Plan
        action={
          <PlanButton href={PRO_CHECKOUT_URL} icon="sparkles">
            Get Pro
          </PlanButton>
        }
        badge="One payment"
        description="Every icon, style and tool, for life."
        features={PRO_FEATURES}
        lead="Everything in Free, plus:"
        name="Pro"
        option={
          <p className={OPTION_ROW}>
            Unlimited projects
            <span className="text-muted-foreground font-mono text-xs">
              lifetime updates
            </span>
          </p>
        }
        price={PRICING.PRO}
        priceNote="once"
      />
    </div>
    <PlanFootnote>
      plus tax where it applies ·{" "}
      <FootnoteLink href="/terms">terms</FootnoteLink> ·{" "}
      <FootnoteLink href="/refunds">refunds</FootnoteLink>
    </PlanFootnote>
  </div>
);

/** The home page's pricing: the two plans, and a way to the full comparison. */
const PricingSection = () => (
  <section className="view-container scroll-mt-24 py-24" id="pricing">
    <SectionHeading
      center
      description="The animated Heroicons are free and MIT licensed. Pro is one payment for everything else, and everything added later."
      eyebrow="Pricing"
      muted="Pro, once."
      title="Free forever."
    />
    <PricingTable />
    <p className="text-muted-foreground mt-4 text-center font-sans text-sm">
      <a
        className="hover:text-foreground underline underline-offset-4"
        href="/pricing#compare"
      >
        Compare Free and Pro in full
      </a>
    </p>
  </section>
);

export { BUY, FootnoteLink, Plan, PlanFootnote, PricingSection, PricingTable };
export type { Feature };
