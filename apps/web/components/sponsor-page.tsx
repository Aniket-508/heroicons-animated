import {
  ChatBubbleLeftRightIcon,
  CheckIcon,
  CodeBracketIcon,
  DocumentTextIcon,
  HomeIcon,
  ListBulletIcon,
  MegaphoneIcon,
  PhotoIcon,
  ShareIcon,
  StarIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon } from "@heroicons/react/24/solid";
import type { Format } from "@number-flow/react";
import { useEffect, useState } from "react";
import type { ComponentType } from "react";

import {
  BUY,
  FootnoteLink,
  Plan,
  PlanFootnote,
} from "@/components/pricing-table";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { NumberFlow } from "@/components/ui/number-flow";
import { Raised } from "@/components/ui/raised";
import { Skeleton } from "@/components/ui/skeleton";
import { checkoutUrl, LINK, PRO, SITE, SPONSOR } from "@/constants";
import type { Stats } from "@/endpoints/stats";
import { cn } from "@/lib/utils";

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

/** The icon beside each perk in a tier's list. */
const PERK_ICON: Record<string, ComponentType<{ className?: string }>> = {
  "Direct line for feedback and icon requests": ChatBubbleLeftRightIcon,
  "Larger logo in the README": DocumentTextIcon,
  "Larger logo on the sponsors page": PhotoIcon,
  "Largest logo in the README": DocumentTextIcon,
  "Largest logo on the home page": HomeIcon,
  "Largest logo on the sponsors page": PhotoIcon,
  "Listed on the sponsors page": ListBulletIcon,
  "Logo in the README": DocumentTextIcon,
  "Logo on the home page": HomeIcon,
  "Shoutout on X": MegaphoneIcon,
};

/** Live counts as "441K+"; the fixed ones in full. */
const COMPACT: Format = { maximumFractionDigits: 1, notation: "compact" };

/**
 * A count that rolls up from zero once it's known: it mounts at 0, then
 * NumberFlow animates to the value.
 */
const StatNumber = ({ value, live }: { value: number; live: boolean }) => {
  const [rolled, setRolled] = useState(false);
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- the roll starts after the first paint at 0
    setRolled(true);
  }, []);
  return (
    <NumberFlow
      className="font-mono text-[30px] leading-none tracking-[-0.04em] tabular-nums"
      format={live ? COMPACT : undefined}
      locales="en-US"
      suffix={live ? "+" : undefined}
      value={rolled ? value : 0}
    />
  );
};

/**
 * The four headline numbers. The live ones are undefined while /api/stats
 * loads (a skeleton) and null when their source couldn't be read (a dash).
 */
const statItems = (stats: Stats | undefined, loaded: boolean) => [
  {
    label: "Pageviews last month",
    live: true,
    value: loaded ? (stats?.pageviewsLastMonth ?? null) : undefined,
  },
  {
    label: "GitHub stars",
    live: true,
    value: loaded ? (stats?.stars ?? null) : undefined,
  },
  {
    label: "npm downloads last month",
    live: true,
    value: loaded ? (stats?.downloadsLastMonth ?? null) : undefined,
  },
  { label: "Icons with Pro", live: false, value: PRO.ICONS },
];

/**
 * A tier's row of sponsors: none yet, so an invitation to be the first,
 * which turns to "Take this spot" with a heart on hover.
 */
const SponsorRow = ({ tier, size }: { tier: string; size: string }) => (
  <div className="flex flex-col items-center gap-3">
    <h2 className="text-muted-foreground font-sans text-sm">{tier} sponsors</h2>
    <a
      className={cn(
        "group border-border text-muted-foreground hover:text-foreground hover:border-primary/40 grid place-items-center rounded-2xl border border-dashed font-sans text-sm transition-colors",
        size
      )}
      href="#tiers"
    >
      {/* Both in one cell, so the box keeps its size as they swap. */}
      <span className="col-start-1 row-start-1 transition-opacity group-hover:opacity-0">
        Be the first {tier} sponsor
      </span>
      <span className="col-start-1 row-start-1 flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
        <HeartIcon aria-hidden="true" className="text-primary size-4" />
        Take this spot
      </span>
    </a>
  </div>
);

/** Vercel's triangle and wordmark. */
const VercelLogo = ({ className }: { className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center gap-2.5 font-sans font-semibold tracking-[-0.04em]",
      className
    )}
  >
    <svg
      aria-hidden="true"
      className="h-[0.85em] w-auto"
      fill="currentColor"
      viewBox="0 0 76 65"
    >
      <path d="M37.527 0 75.054 65H0L37.527 0Z" />
    </svg>
    Vercel
  </span>
);

const SponsorPage = () => {
  const [thanked, setThanked] = useState(false);
  // What /api/stats answered, `{}` if it failed; null until then (skeletons).
  const [answer, setAnswer] = useState<{ stats?: Stats } | null>(null);

  // Dodo's return adds `status=succeeded`.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // oxlint-disable-next-line react/set-state-in-effect -- hydration-safe read of the URL
    setThanked(params.get("status") === "succeeded");
  }, []);

  useEffect(() => {
    let current = true;
    fetch("/api/stats")
      .then((response) =>
        response.ok ? (response.json() as Promise<Stats>) : undefined
      )
      .then((stats) => current && setAnswer({ stats }))
      // A failed read shows dashes for the live numbers; the rest still works.
      .catch(() => current && setAnswer({}));
    return () => {
      current = false;
    };
  }, []);

  return (
    <div className="not-prose" data-site-page>
      <section className="view-container pt-16 pb-16 sm:pt-24">
        <div className="mx-auto mb-12 flex max-w-[640px] flex-col items-center text-center">
          <h1 className="font-sans text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[56px]">
            Keep the icons
            <span className="text-neutral-400 dark:text-neutral-500">
              {" "}
              free.
            </span>
          </h1>
          {/* Back from checkout, the thanks takes the subtitle's place at
              about its length, so nothing below moves when it appears. */}
          <p className="text-muted-foreground mt-5 font-sans text-[17px] leading-relaxed">
            {thanked ? (
              <>
                <span className="text-primary">
                  Thank you for sponsoring {SITE.NAME}.
                </span>{" "}
                Reply to your receipt with your logo, name and link, and it goes
                up where your tier says.
              </>
            ) : (
              <>
                Your support keeps {SITE.NAME} free and open source for
                developers everywhere: new icons, new platforms, and the upkeep
                in between.
              </>
            )}
          </p>
        </div>

        <Raised
          caption={
            <span>
              live from Vercel Web Analytics, GitHub and npm · updated hourly
            </span>
          }
          captionClassName="justify-center"
          className="mx-auto max-w-[960px]"
          // Each stat is its own card: the panel around them draws nothing.
          // `!`: tailwind-merge doesn't know `shadow-raised` is a shadow.
          panelClassName="grid grid-cols-2 gap-1.5 bg-transparent shadow-none! sm:grid-cols-4"
        >
          {statItems(answer?.stats, answer !== null).map(
            ({ label, value, live }) => (
              <div
                className="bg-card shadow-raised flex flex-col gap-2 rounded-2xl p-6"
                key={label}
              >
                {/* One fixed-height slot for the skeleton, dash and number,
                    so the card keeps its height as the count arrives. */}
                <div className="flex h-9 items-center">
                  {value === undefined && <Skeleton className="h-7 w-20" />}
                  {value === null && (
                    <span className="text-muted-foreground font-mono text-[30px] leading-none">
                      –
                    </span>
                  )}
                  {typeof value === "number" && (
                    <StatNumber live={live} value={value} />
                  )}
                </div>
                <span className="text-muted-foreground font-sans text-sm">
                  {label}
                </span>
              </div>
            )
          )}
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
          <div className="flex flex-col gap-6">
            <div className="grid gap-4 pt-4 lg:grid-cols-3">
              {SPONSOR.TIERS.map((tier, index) => (
                <Plan
                  action={
                    <a
                      className={cn(buttonVariants({ size: "lg" }), BUY)}
                      href={checkoutUrl(
                        tier.product,
                        undefined,
                        `/sponsor?tier=${tier.id}`
                      )}
                    >
                      Sponsor as {tier.name}
                    </a>
                  }
                  badge={index === 0 ? "Most impact" : undefined}
                  description={tier.description}
                  features={tier.perks.map((perk) => ({
                    icon: PERK_ICON[perk] ?? CheckIcon,
                    text: perk,
                  }))}
                  key={tier.id}
                  lead="Your sponsorship includes:"
                  name={tier.name}
                  price={tier.price}
                  priceNote="/ month"
                />
              ))}
            </div>
            <PlanFootnote>
              payments by Dodo Payments, our merchant of record ·{" "}
              <FootnoteLink href="/terms#sponsorships">terms</FootnoteLink> ·{" "}
              <FootnoteLink href="/refunds#sponsorships">refunds</FootnoteLink>
            </PlanFootnote>
          </div>
        </div>

        <div className="mx-auto mt-24 flex max-w-[880px] flex-col items-center text-center">
          <h2 className="font-sans text-xl font-semibold tracking-[-0.02em]">
            Platform sponsors
          </h2>
          <p className="text-muted-foreground mt-2 font-sans text-sm">
            Products that back {SITE.NAME} through their open-source programs.
          </p>
          <a
            className="bg-card shadow-edge hover:bg-muted mt-8 flex min-w-[320px] flex-col items-center gap-3 rounded-3xl px-12 py-10 transition-colors"
            href={LINK.VERCEL_OSS}
            rel="noopener noreferrer"
            target="_blank"
          >
            <VercelLogo className="text-[44px] leading-none" />
            <span className="text-muted-foreground font-sans text-sm">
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
