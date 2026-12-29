import { ICONS } from "@heroicons-animated/catalog";
import {
  ArrowPathIcon,
  BriefcaseIcon,
  CodeBracketIcon,
  CommandLineIcon,
  CubeIcon,
  CursorArrowRippleIcon,
  KeyIcon,
  LifebuoyIcon,
  MinusIcon,
  PlusIcon,
  ScaleIcon,
  SpeakerWaveIcon,
  Square2StackIcon,
  SquaresPlusIcon,
  SwatchIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import type { Format } from "@number-flow/react";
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
import { Digits } from "@/components/ui/digits";
import { NumberFlow } from "@/components/ui/number-flow";
import { Raised } from "@/components/ui/raised";
import {
  FRAMEWORKS,
  PRICING,
  PRO,
  proCheckoutUrl,
  REGULAR_PRICING,
} from "@/constants";
import { cn } from "@/lib/utils";

/** "$79", "$1,012", "$4.50": as NumberFlow draws them, so widths reserved from it match. */
const priceFormat = (value: number): Format => ({
  currency: "USD",
  maximumFractionDigits: 2,
  minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  style: "currency",
});

const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", priceFormat(value)).format(value);

/** A plan's price: right from the first paint, rolling only when Team's seats change it. */
const PlanPrice = ({ value }: { value: number }) => (
  <span
    className="inline-block font-mono text-4xl leading-10 tabular-nums"
    style={{ minWidth: `${formatPrice(value).length}ch` }}
  >
    <NumberFlow
      format={priceFormat(value)}
      // "$79" in every browser locale, not "US$ 79".
      locales="en-US"
      value={value}
    />
  </span>
);

type Feature = {
  icon: ComponentType<{ className?: string }>;
  text: ReactNode;
};

// Free is everything open: the Heroicons, animated in outline and solid, with
// their sounds. Pro is everything drawn on top of that.
const FREE: Feature[] = [
  {
    icon: CursorArrowRippleIcon,
    text: `${ICONS.length} Heroicons, animated in outline and solid`,
  },
  { icon: SpeakerWaveIcon, text: "A sound for each of them" },
  {
    icon: CodeBracketIcon,
    text: `${FRAMEWORKS.length} frameworks and plain SVG`,
  },
  { icon: CommandLineIcon, text: "shadcn registry and CLI" },
  { icon: ScaleIcon, text: "MIT license, open source" },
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
  { icon: UserGroupIcon, text: "One license for the whole team" },
  { icon: KeyIcon, text: "One key, shared across seats" },
  { icon: BriefcaseIcon, text: "Commercial use across your company" },
  { icon: LifebuoyIcon, text: "Priority icon requests and support" },
];

/** The row above each plan's button: one height in every plan, so the buttons line up. */
const OPTION_ROW =
  "bg-secondary/60 flex h-11 items-center justify-between gap-2 rounded-full p-1 pl-4 font-sans text-sm";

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
    captionClassName="text-foreground block px-6 pt-5 pb-4 font-sans text-sm"
    className={cn(badge && "bg-primary/15")}
    panelClassName={cn(
      "flex-none gap-0 px-6 py-6",
      badge && "ring-primary ring-2"
    )}
  >
    {badge && (
      <Badge className="absolute -top-3 left-1/2 h-6 -translate-x-1/2 px-3">
        {badge}
      </Badge>
    )}
    <CardHeader className="px-0">
      <CardTitle className="text-base font-medium">
        <h3>{name}</h3>
      </CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="px-0">
      {/* One row however wide the card: the price, the regular one struck
          through, then the offer. Its height is fixed: the price's box
          changes when NumberFlow takes over from the server text (it sets
          its own line height and digit masks), and that moved the row's
          baseline, so the card grew or shrank by a pixel or two. */}
      <p className="mt-6 flex h-10 flex-nowrap items-baseline gap-x-1.5">
        <PlanPrice value={price} />
        {regular === undefined ? (
          <span className="text-muted-foreground text-sm">{priceNote}</span>
        ) : (
          <>
            <s className="text-muted-foreground font-mono text-base tabular-nums">
              {formatPrice(regular)}
            </s>
            <span className="text-primary text-sm whitespace-nowrap">
              launch price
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

const BUY = "w-full text-base";

/** The line of terms under a row of plans. */
const PlanFootnote = ({ children }: { children: ReactNode }) => (
  <p className="text-muted-foreground text-center text-sm">{children}</p>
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
          description="The open-source set."
          features={FREE}
          lead="Everything open source:"
          name="Free"
          option={<p className={OPTION_ROW}>No sign-up, no key</p>}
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
          option={<p className={OPTION_ROW}>1 seat, every project</p>}
          price={PRICING.PERSONAL}
          regular={REGULAR_PRICING.PERSONAL}
        />
        <Plan
          action={
            <a
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                BUY
              )}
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
                <span className="text-muted-foreground ml-2 text-xs">
                  +<Digits>{formatPrice(PRICING.EXTRA_SEAT)}</Digits> each
                </span>
              </span>
              <div className="flex gap-1">
                <Button
                  aria-label="Remove a seat"
                  disabled={seats <= PRICING.TEAM_SEATS}
                  onClick={() => setSeats(seats - 1)}
                  size="icon"
                  variant="outline"
                >
                  <MinusIcon aria-hidden="true" />
                </Button>
                <Button
                  aria-label="Add a seat"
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
        Prices exclude tax. See the{" "}
        <FootnoteLink href="/terms">terms</FootnoteLink> and{" "}
        <FootnoteLink href="/refunds">refund policy</FootnoteLink>.
      </PlanFootnote>
    </div>
  );
};

const PricingSection = () => (
  <section className="view-container py-8 sm:py-12" id="pricing">
    <div className="mb-6 max-w-[420px]">
      <h2 className="heading-section">
        Free icons{" "}
        <span className="text-neutral-400 dark:text-neutral-500">
          and Pro for one payment
        </span>
      </h2>
    </div>
    <PricingTable />
  </section>
);

export { BUY, FootnoteLink, Plan, PlanFootnote, PricingSection, PricingTable };
export type { Feature };
