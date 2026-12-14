import { ICONS } from "@heroicons-animated/catalog";
import {
  ArrowPathIcon,
  BriefcaseIcon,
  CodeBracketIcon,
  CommandLineIcon,
  CubeIcon,
  KeyIcon,
  LifebuoyIcon,
  MinusIcon,
  PlusIcon,
  ScaleIcon,
  SparklesIcon,
  SpeakerWaveIcon,
  Square2StackIcon,
  SquaresPlusIcon,
  SwatchIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { NumberFlow } from "@/components/ui/number-flow";
import { Raised } from "@/components/ui/raised";
import {
  FRAMEWORKS,
  percentOff,
  PRICING,
  PRO,
  proCheckoutUrl,
  REGULAR_PRICING,
} from "@/constants";
import { cn } from "@/lib/utils";

const formatPrice = (value: number) =>
  `$${Number.isInteger(value) ? value : value.toFixed(2)}`;

/**
 * A plan's price in NumberFlow: it counts up from $0 the first time it
 * scrolls into view, then rolls to every new price (the Team seats).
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

  return (
    // A block of its own, so the observer has a box to see, as wide as the
    // final price from the start: "/ month" beside it stays put as the
    // digits count up from $0.
    <span
      className="inline-block font-mono text-[40px] leading-none tracking-[-0.04em] tabular-nums"
      ref={ref}
      style={{ minWidth: `${formatPrice(value).length}ch` }}
    >
      <NumberFlow
        format={{
          currency: "USD",
          maximumFractionDigits: 2,
          minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
          style: "currency",
        }}
        // "$79" in every browser locale, not "US$ 79".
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
// their sounds. Pro is everything drawn on top of that.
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
  { icon: CommandLineIcon, text: "shadcn registry and CLI" },
  { icon: ScaleIcon, text: "MIT licence, open source" },
];

const PERSONAL: Feature[] = [
  {
    icon: SquaresPlusIcon,
    text: `${PRO.NEW_ICONS.toLocaleString("en-US")} new icons in Heroicons' style, each with its sound`,
  },
  {
    icon: SwatchIcon,
    text: "Duostroke, duosolid, contrast and glass for every icon",
  },
  { icon: Square2StackIcon, text: "Standard and sharp corners" },
  { icon: CubeIcon, text: "Pro registry, CLI and ZIP downloads" },
  { icon: ArrowPathIcon, text: "Every future icon, style and sound" },
  { icon: BriefcaseIcon, text: "Commercial use, client work included" },
];

const TEAM: Feature[] = [
  { icon: UserGroupIcon, text: "One licence for the whole team" },
  { icon: KeyIcon, text: "One key, shared across seats" },
  { icon: BriefcaseIcon, text: "Commercial use across your company" },
  { icon: LifebuoyIcon, text: "Priority icon requests and support" },
];

/** The row above each plan's button: one height in every plan, so the buttons line up. */
const OPTION_ROW =
  "bg-secondary/60 flex h-11 items-center justify-between gap-2 rounded-xl p-1 pl-4 font-sans text-sm";

/** A plan card: name, price, an optional option row and a button, its features in the tray below. */
const Plan = ({
  name,
  description,
  price,
  regular,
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
  /** The regular price, struck through beside `price` while an offer runs. */
  regular?: number;
  /** A word after the price; an offer shows its own block instead. */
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
                className="text-primary mt-px size-[18px] shrink-0"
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
      {/* One row however wide the card: the price, the regular one struck
          through, then what the offer is in two small lines. */}
      <p className="mt-6 flex flex-nowrap items-baseline gap-x-1.5">
        <PlanPrice value={price} />
        {regular === undefined ? (
          <span className="text-muted-foreground font-mono text-xs">
            {priceNote}
          </span>
        ) : (
          <>
            <s className="text-muted-foreground font-mono text-base tabular-nums">
              {formatPrice(regular)}
            </s>
            {/* "20% off" sits in the row, on the prices' baseline; "launch
                price" stacks above it, out of flow. */}
            <span className="relative font-mono text-xs leading-tight">
              <span className="text-muted-foreground absolute bottom-full left-0 whitespace-nowrap">
                launch price
              </span>
              <span className="text-primary tabular-nums">
                {percentOff(price, regular)}% off
              </span>
            </span>
          </>
        )}
      </p>
      <div className="mt-6 flex flex-col gap-2">
        {option}
        {action}
      </div>
    </CardContent>
  </Raised>
);

const BUY = "h-11 w-full";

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

const PricingTable = () => {
  const [seats, setSeats] = useState<number>(PRICING.TEAM_SEATS);
  // Extra seats cost the same at launch and after, so only the base differs.
  const extraSeats = (seats - PRICING.TEAM_SEATS) * PRICING.EXTRA_SEAT;
  const teamPrice = PRICING.TEAM + extraSeats;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 pt-4 lg:grid-cols-3">
        <Plan
          action={
            <a
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                BUY
              )}
              href="/icons"
            >
              Browse free icons
            </a>
          }
          description="For everyone, forever."
          features={FREE}
          lead="Everything open source:"
          name="Free"
          option={
            <p className={OPTION_ROW}>
              No sign-up, no key
              <span className="text-muted-foreground pr-3 font-mono text-xs">
                MIT
              </span>
            </p>
          }
          price={0}
          priceNote="forever"
        />
        <Plan
          action={
            <a
              className={cn(buttonVariants({ size: "lg" }), BUY)}
              href={proCheckoutUrl("personal")}
            >
              Get Personal
            </a>
          }
          description="For solo designers and developers."
          badge="Most popular"
          features={PERSONAL}
          lead="Everything in Free, plus:"
          name="Personal"
          option={
            <p className={OPTION_ROW}>
              1 seat, every project
              <span className="text-muted-foreground pr-3 font-mono text-xs">
                lifetime updates
              </span>
            </p>
          }
          price={PRICING.PERSONAL}
          regular={REGULAR_PRICING.PERSONAL}
        />
        <Plan
          action={
            <a
              className={cn(buttonVariants({ size: "lg" }), BUY)}
              href={proCheckoutUrl("team", seats)}
            >
              Get Team, {seats} seats
            </a>
          }
          description={`Up to ${seats} people at one company.`}
          option={
            <div className={OPTION_ROW}>
              <span className="flex items-baseline">
                <NumberFlow className="font-mono tabular-nums" value={seats} />
                &nbsp;seats
                <span className="text-muted-foreground ml-2 font-mono text-xs tabular-nums">
                  +{formatPrice(PRICING.EXTRA_SEAT)} each
                </span>
              </span>
              <div className="flex gap-1">
                <Button
                  aria-label="Remove a seat"
                  className="rounded-lg"
                  disabled={seats <= PRICING.TEAM_SEATS}
                  onClick={() => setSeats(seats - 1)}
                  size="icon"
                  variant="outline"
                >
                  <MinusIcon aria-hidden="true" />
                </Button>
                <Button
                  aria-label="Add a seat"
                  className="rounded-lg"
                  onClick={() => setSeats(seats + 1)}
                  size="icon"
                  variant="outline"
                >
                  <PlusIcon aria-hidden="true" />
                </Button>
              </div>
            </div>
          }
          features={TEAM}
          lead="Everything in Personal, plus:"
          name="Team"
          price={teamPrice}
          regular={REGULAR_PRICING.TEAM + extraSeats}
        />
      </div>
      <PlanFootnote>
        plus tax where it applies ·{" "}
        <FootnoteLink href="/terms">terms</FootnoteLink> ·{" "}
        <FootnoteLink href="/refunds">refunds</FootnoteLink>
      </PlanFootnote>
    </div>
  );
};

const PricingSection = () => (
  <section className="view-container py-24" id="pricing">
    <div className="mb-10 max-w-[600px]">
      <h2 className="font-sans text-[32px] leading-tight font-semibold tracking-[-0.035em] sm:text-[40px]">
        Free forever.{" "}
        <span className="text-neutral-400 dark:text-neutral-500">
          Pro, once.
        </span>
      </h2>
    </div>
    <PricingTable />
  </section>
);

export { BUY, FootnoteLink, Plan, PlanFootnote, PricingSection, PricingTable };
export type { Feature };
