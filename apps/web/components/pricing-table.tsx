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
import { useState } from "react";
import type { ComponentType, ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Raised } from "@/components/ui/raised";
import { CHECKOUT, checkoutUrl, FRAMEWORKS, PRICING, PRO } from "@/constants";
import { cn } from "@/lib/utils";

const formatPrice = (value: number) =>
  `$${Number.isInteger(value) ? value : value.toFixed(2)}`;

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

const Plan = ({
  name,
  description,
  price,
  priceNote,
  lead,
  features,
  featured = false,
  action,
  option,
}: {
  name: string;
  description: string;
  price: string;
  priceNote: string;
  lead: string;
  features: Feature[];
  featured?: boolean;
  action: ReactNode;
  /** The row above the button, one line tall. */
  option: ReactNode;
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
    className={cn(featured && "bg-primary/15")}
    panelClassName={cn(
      "flex-none gap-0 px-7 py-7",
      featured &&
        "ring-primary shadow-[0_24px_48px_-24px_color-mix(in_oklab,var(--color-primary),transparent_40%)] ring-2"
    )}
  >
    {featured && (
      <Badge className="absolute -top-3 left-1/2 h-6 -translate-x-1/2 px-3">
        Most popular
      </Badge>
    )}
    <CardHeader className="px-0">
      <CardTitle className="text-lg font-normal">
        <h3>{name}</h3>
      </CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="px-0">
      <p className="mt-6 flex items-baseline gap-2">
        <span className="font-sans text-[44px] leading-none tracking-[-0.03em] tabular-nums">
          {price}
        </span>
        <span className="text-muted-foreground font-mono text-xs">
          {priceNote}
        </span>
      </p>
      <div className="mt-6 flex flex-col gap-2">
        {option}
        {action}
      </div>
    </CardContent>
  </Raised>
);

const BUY = "h-11 w-full";

const PricingTable = () => {
  const [seats, setSeats] = useState<number>(PRICING.TEAM_SEATS);
  const teamPrice =
    PRICING.TEAM + (seats - PRICING.TEAM_SEATS) * PRICING.EXTRA_SEAT;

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
          price="$0"
          priceNote="forever"
        />
        <Plan
          action={
            <a
              className={cn(buttonVariants({ size: "lg" }), BUY)}
              href={checkoutUrl(CHECKOUT.PERSONAL)}
            >
              Get Personal
            </a>
          }
          description="One person, freelancers included."
          featured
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
          price={formatPrice(PRICING.PERSONAL)}
          priceNote="one-time"
        />
        <Plan
          action={
            <a
              className={cn(buttonVariants({ size: "lg" }), BUY)}
              href={checkoutUrl(CHECKOUT.TEAM, teamPrice)}
            >
              Get Team, {seats} seats
            </a>
          }
          description={`Up to ${seats} people at one company.`}
          option={
            <div className={OPTION_ROW}>
              <span>
                {seats} seats
                <span className="text-muted-foreground ml-2 font-mono text-xs">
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
          price={formatPrice(teamPrice)}
          priceNote="one-time"
        />
      </div>
      <p className="text-muted-foreground text-center font-mono text-xs">
        one payment, no subscription · plus tax where it applies ·{" "}
        <a
          className="hover:text-foreground underline underline-offset-4"
          href="/terms"
        >
          terms
        </a>{" "}
        ·{" "}
        <a
          className="hover:text-foreground underline underline-offset-4"
          href="/refunds"
        >
          refund policy
        </a>
      </p>
    </div>
  );
};

const PricingSection = () => (
  <section className="view-container py-24" id="pricing">
    <div className="mb-10 max-w-[600px]">
      <p className="text-primary font-mono text-xs tracking-wider uppercase">
        Pricing
      </p>
      <h2 className="mt-3 font-sans text-[32px] leading-tight font-semibold tracking-[-0.035em] sm:text-[40px]">
        Free forever.{" "}
        <span className="text-neutral-400 dark:text-neutral-500">
          Pro, once.
        </span>
      </h2>
      <p className="text-muted-foreground mt-3 font-sans">
        The free icons stay free and MIT licensed. Pro is a single payment, and
        every icon, style and sound added later is yours too.
      </p>
    </div>
    <PricingTable />
  </section>
);

export { PricingSection, PricingTable };
