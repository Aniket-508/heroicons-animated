import { ICONS } from "@heroicons-animated/catalog";
import {
  CheckIcon,
  CodeBracketIcon,
  HeartIcon,
  ShareIcon,
  StarIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import type { ComponentType } from "react";

import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Raised } from "@/components/ui/raised";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CHECKOUT, checkoutUrl, LINK, PRO, SITE, SPONSOR } from "@/constants";
import type { Stats } from "@/endpoints/stats";
import { cn } from "@/lib/utils";

const AMOUNT_RE = /^\d{0,6}(?:\.\d{0,2})?$/u;

const HELP: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
  href: string;
}[] = [
  {
    href: LINK.GITHUB,
    icon: StarIcon,
    text: "Stars help others find the library.",
    title: "Star the repo",
  },
  {
    href: `${LINK.GITHUB}/blob/main/CONTRIBUTING.md`,
    icon: CodeBracketIcon,
    text: "New icons, fixes and framework packages are welcome.",
    title: "Contribute",
  },
  {
    href: `https://x.com/intent/post?text=${encodeURIComponent(`Animated Heroicons for every framework: ${SITE.URL}`)}`,
    icon: ShareIcon,
    text: "Tell a friend or post about it on X.",
    title: "Share it",
  },
];

/** A whole-dollar amount without cents, else two decimals. */
const formatAmount = (value: number) =>
  Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;

const COMPACT = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 1,
  notation: "compact",
});

/** A live number as "441K+", or nothing when its source couldn't be read. */
const live = (label: string, value: number | null | undefined) =>
  typeof value === "number"
    ? [{ label, value: `${COMPACT.format(value)}+` }]
    : [];

/** The headline numbers: live ones from /api/stats, then the fixed ones. */
const statItems = (stats: Stats | undefined) => [
  ...live("Pageviews last month", stats?.pageviewsLastMonth),
  ...live("GitHub stars", stats?.stars),
  ...live("npm downloads last month", stats?.downloadsLastMonth),
  { label: "Free icons, animated", value: String(ICONS.length) },
  { label: "Icons with Pro", value: PRO.ICONS.toLocaleString("en-US") },
  ...live("Pageviews since launch", stats?.pageviewsTotal),
];

/** A tier's row of sponsors: none yet, so an invitation to be the first. */
const SponsorRow = ({ tier, size }: { tier: string; size: string }) => (
  <div className="flex flex-col items-center gap-4">
    <h2 className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
      {tier}
    </h2>
    <a
      className={cn(
        "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 flex items-center justify-center rounded-2xl border border-dashed font-sans text-sm transition-colors",
        size
      )}
      href="#tiers"
    >
      Be the first {tier} sponsor
    </a>
  </div>
);

const SponsorPage = () => {
  // The amount as typed, so a half-typed "12." stays as it is.
  const [typed, setTyped] = useState(String(SPONSOR.DEFAULT));
  const [thanked, setThanked] = useState(false);
  const [stats, setStats] = useState<Stats>();
  const amount = Number(typed);
  const valid = Number.isFinite(amount) && amount >= SPONSOR.MIN;
  const preset = SPONSOR.PRESETS.find((value) => value === amount);

  // `?amount=` prefills the one-time amount; Dodo's return adds
  // `status=succeeded`.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefill = Number(params.get("amount"));
    if (Number.isFinite(prefill) && prefill >= SPONSOR.MIN) {
      // oxlint-disable-next-line react/set-state-in-effect -- hydration-safe read of the URL
      setTyped(String(prefill));
    }
    setThanked(params.get("status") === "succeeded");
  }, []);

  useEffect(() => {
    let current = true;
    fetch("/api/stats")
      .then((response) =>
        response.ok ? (response.json() as Promise<Stats>) : undefined
      )
      .then((loaded) => current && loaded && setStats(loaded))
      // A failed read leaves the live numbers out; the rest of the page works.
      .catch(() => current && setStats(undefined));
    return () => {
      current = false;
    };
  }, []);

  const items = statItems(stats);

  return (
    <div className="not-prose" data-site-page>
      <section className="view-container pt-16 pb-16 sm:pt-24">
        <div className="mx-auto mb-12 flex max-w-[640px] flex-col items-center text-center">
          <p className="text-primary font-mono text-xs tracking-wider uppercase">
            Sponsors
          </p>
          <h1 className="mt-3 font-sans text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[56px]">
            Keep the icons
            <span className="text-neutral-400 dark:text-neutral-500">
              {" "}
              free.
            </span>
          </h1>
          <p className="text-muted-foreground mt-5 font-sans text-[17px] leading-relaxed">
            Your support keeps {SITE.NAME} free and open source for developers
            everywhere: new icons, new platforms, and the upkeep in between.
          </p>
        </div>

        {thanked && (
          <p className="bg-primary/10 text-primary mx-auto mb-10 flex max-w-[520px] items-center justify-center gap-2 rounded-xl px-4 py-3 font-sans text-sm">
            <HeartIcon aria-hidden="true" className="size-4 shrink-0" />
            Thank you for sponsoring {SITE.NAME}.
          </p>
        )}

        <Raised
          caption={
            <span>
              live from Vercel Web Analytics, GitHub and npm · updated hourly
            </span>
          }
          className="mx-auto max-w-[960px]"
          panelClassName="grid grid-cols-2 gap-6 p-7 sm:grid-cols-3"
        >
          {items.map(({ label, value }) => (
            <div className="flex flex-col gap-1" key={label}>
              <span className="font-sans text-[32px] leading-none tracking-[-0.03em] tabular-nums">
                {value}
              </span>
              <span className="text-muted-foreground font-sans text-sm">
                {label}
              </span>
            </div>
          ))}
        </Raised>

        <div className="mx-auto mt-16 flex max-w-[960px] flex-col gap-10">
          <SponsorRow size="h-28 w-full max-w-[420px]" tier="Diamond" />
          <SponsorRow size="h-20 w-full max-w-[320px]" tier="Gold" />
          <SponsorRow size="h-14 w-full max-w-[240px]" tier="Silver" />
        </div>

        <div className="mx-auto mt-24 max-w-[1040px] scroll-mt-24" id="tiers">
          <div className="mb-10 text-center">
            <h2 className="font-sans text-[32px] leading-tight font-semibold tracking-[-0.035em]">
              Put your logo in front of developers
            </h2>
            <p className="text-muted-foreground mt-3 font-sans">
              Pick a tier and reach the people building with {SITE.NAME}. Cancel
              anytime.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {SPONSOR.TIERS.map((tier, index) => (
              <Raised
                className={cn(index === 0 && "bg-primary/15")}
                key={tier.id}
                panelClassName={cn(
                  "gap-6 p-7",
                  index === 0 && "ring-primary ring-2"
                )}
              >
                {index === 0 && (
                  <Badge className="absolute -top-3 left-1/2 h-6 -translate-x-1/2 px-3">
                    Most impact
                  </Badge>
                )}
                <div>
                  <h3 className="font-sans text-lg">{tier.name}</h3>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className="font-sans text-[44px] leading-none tracking-[-0.03em] tabular-nums">
                      ${tier.price}
                    </span>
                    <span className="text-muted-foreground font-mono text-xs">
                      / month
                    </span>
                  </p>
                </div>
                <ul className="flex flex-1 flex-col gap-3 font-sans text-sm">
                  {tier.perks.map((perk) => (
                    <li className="flex items-start gap-3" key={perk}>
                      <CheckIcon
                        aria-hidden="true"
                        className="text-primary mt-px size-[18px] shrink-0"
                      />
                      {perk}
                    </li>
                  ))}
                </ul>
                <a
                  className={cn(buttonVariants({ size: "lg" }), "h-11 w-full")}
                  href={checkoutUrl(
                    tier.product,
                    undefined,
                    `/sponsor?tier=${tier.id}`
                  )}
                >
                  Sponsor as {tier.name}
                </a>
              </Raised>
            ))}
          </div>
          <p className="text-muted-foreground mt-6 text-center font-mono text-xs">
            billed monthly in USD until you cancel · payments by Dodo Payments,
            our merchant of record ·{" "}
            <a
              className="hover:text-foreground underline underline-offset-4"
              href="/terms#sponsorships"
            >
              terms
            </a>{" "}
            ·{" "}
            <a
              className="hover:text-foreground underline underline-offset-4"
              href="/refunds#sponsorships"
            >
              cancellation and refunds
            </a>
          </p>
        </div>

        <div className="mx-auto mt-24 max-w-[520px]">
          <div className="mb-8 text-center">
            <h2 className="font-sans text-[32px] leading-tight font-semibold tracking-[-0.035em]">
              Or sponsor once
            </h2>
            <p className="text-muted-foreground mt-3 font-sans">
              Any amount from {formatAmount(SPONSOR.MIN)}, one payment.
            </p>
          </div>
          <Raised
            caption={<span>one-time · from {formatAmount(SPONSOR.MIN)}</span>}
            panelClassName="gap-6 p-7"
          >
            <div className="flex flex-col gap-3">
              <p className="font-sans text-sm font-medium">Choose an amount</p>
              <ToggleGroup
                aria-label="Amount"
                className="grid w-full grid-cols-4 gap-2"
                onValueChange={(next: string[]) => {
                  const [chosen] = next;
                  if (chosen) {
                    setTyped(chosen);
                  }
                }}
                spacing={2}
                value={preset === undefined ? [] : [String(preset)]}
              >
                {SPONSOR.PRESETS.map((value) => (
                  <ToggleGroupItem
                    className="bg-card shadow-edge hover:bg-muted aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/90 aria-pressed:hover:text-primary-foreground h-10 w-full rounded-lg font-sans text-sm tabular-nums"
                    key={value}
                    value={String(value)}
                  >
                    ${value}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
            <label className="flex flex-col gap-3">
              <span className="font-sans text-sm font-medium">
                Or enter your own
              </span>
              <InputGroup className="h-10">
                <InputGroupAddon>
                  <InputGroupText>$</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput
                  aria-invalid={typed !== "" && !valid}
                  className="tabular-nums"
                  inputMode="decimal"
                  onChange={(event) => {
                    const next = event.target.value.trim();
                    if (AMOUNT_RE.test(next)) {
                      setTyped(next);
                    }
                  }}
                  placeholder={String(SPONSOR.DEFAULT)}
                  value={typed}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>USD</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </label>
            <a
              aria-disabled={!valid}
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-11 w-full",
                !valid && "pointer-events-none opacity-50"
              )}
              href={
                valid
                  ? checkoutUrl(CHECKOUT.SPONSOR, amount, "/sponsor")
                  : undefined
              }
            >
              <HeartIcon aria-hidden="true" />
              {valid
                ? `Sponsor ${formatAmount(amount)} once`
                : `Enter ${formatAmount(SPONSOR.MIN)} or more`}
            </a>
          </Raised>
        </div>

        <div className="mx-auto mt-24 max-w-[880px] text-center">
          <h2 className="font-sans text-xl font-semibold tracking-[-0.02em]">
            Platform sponsors
          </h2>
          <p className="text-muted-foreground mt-2 font-sans text-sm">
            Products that back {SITE.NAME} through their open-source programs.
          </p>
          <a
            className="bg-card shadow-edge hover:bg-muted mt-6 inline-flex items-center gap-3 rounded-2xl px-6 py-4 font-sans transition-colors"
            href={LINK.VERCEL_OSS}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="text-lg">▲ Vercel</span>
            <span className="text-muted-foreground text-sm">
              Hosting sponsor
            </span>
          </a>
        </div>

        <div className="mx-auto mt-24 max-w-[880px]">
          <h2 className="text-center font-sans text-xl font-semibold tracking-[-0.02em]">
            Other ways to help
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {HELP.map(({ icon: Icon, title, text, href }) => (
              <a
                className="bg-card shadow-edge hover:bg-muted flex flex-col gap-2 rounded-2xl p-5 font-sans transition-colors"
                href={href}
                key={title}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon aria-hidden="true" className="text-primary size-5" />
                <span className="text-sm font-medium">{title}</span>
                <span className="text-muted-foreground text-sm">{text}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-24 flex max-w-[640px] flex-col items-center text-center">
          <h2 className="font-sans text-xl font-semibold tracking-[-0.02em]">
            Questions, or need a custom package?
          </h2>
          <p className="text-muted-foreground mt-2 font-sans text-sm">
            Happy to put something together that fits how your team wants to
            show up.
          </p>
          <a
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "mt-6 h-11 px-6"
            )}
            href="/contact?topic=sponsor"
          >
            Get in touch
          </a>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
};

export { SponsorPage };
