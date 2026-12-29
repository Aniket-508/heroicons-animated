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
import { useEffect, useState } from "react";
import type { ComponentType } from "react";

import { VercelLogo } from "@/components/icons";
import {
  BUY,
  FootnoteLink,
  Plan,
  PlanFootnote,
} from "@/components/pricing-table";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { Raised } from "@/components/ui/raised";
import { Skeleton } from "@/components/ui/skeleton";
import {
  checkoutUrl,
  LINK,
  PRO,
  SITE,
  SPONSOR,
  UMAMI_SHARE_URL,
} from "@/constants";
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

/**
 * The four headline numbers. The live ones are undefined while /api/stats
 * loads (a skeleton) and null when their source couldn't be read (a dash).
 */
const statItems = (stats: Stats | undefined, loaded: boolean) => [
  {
    label: "Pageviews last month",
    value: loaded ? (stats?.pageviewsLastMonth ?? null) : undefined,
  },
  {
    label: "GitHub stars",
    value: loaded ? (stats?.stars ?? null) : undefined,
  },
  {
    label: "npm downloads last month",
    value: loaded ? (stats?.downloadsLastMonth ?? null) : undefined,
  },
  { label: "Icons with Pro", value: PRO.ICONS },
];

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
      <section className="view-container pt-10 pb-8 sm:pt-16 sm:pb-12">
        <div className="mx-auto mb-8 flex max-w-[640px] flex-col items-center text-center">
          <h1 className="heading-page">
            Keep the icons
            <span className="text-neutral-400 dark:text-neutral-500">
              {" "}
              free
            </span>
          </h1>
          {/* Back from checkout, the thanks takes the subtitle's place at
              about its length, so nothing below moves when it appears. */}
          <p className="text-muted-foreground mt-4 font-sans text-base text-balance sm:text-lg">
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
              Updated hourly from{" "}
              <a
                className="hover:text-foreground underline underline-offset-2"
                href={UMAMI_SHARE_URL}
                rel="noreferrer"
                target="_blank"
              >
                Umami
              </a>
              , GitHub and npm
            </span>
          }
          captionClassName="justify-center text-center"
          className="w-full"
          // Each stat is its own card: the panel around them draws nothing.
          // `!`: tailwind-merge doesn't know `shadow-raised` is a shadow.
          panelClassName="grid grid-cols-2 gap-1.5 bg-transparent shadow-none! sm:grid-cols-4"
        >
          {statItems(answer?.stats, answer !== null).map(({ label, value }) => (
            <div
              className="bg-card shadow-raised flex flex-col gap-2 rounded-2xl p-6"
              key={label}
            >
              {/* One fixed-height slot for the skeleton, dash and number,
                    so the card keeps its height as the count arrives. */}
              <div className="flex h-9 items-center">
                {value === undefined && <Skeleton className="h-7 w-20" />}
                {value === null && (
                  <span className="text-muted-foreground text-3xl">–</span>
                )}
                {typeof value === "number" && (
                  <span className="text-3xl tabular-nums">
                    {value.toLocaleString("en-US")}
                  </span>
                )}
              </div>
              <span className="text-muted-foreground font-sans text-sm">
                {label}
              </span>
            </div>
          ))}
        </Raised>

        <div className="mt-16 scroll-mt-24 sm:mt-24" id="tiers">
          <div className="mb-6 text-center">
            <h2 className="heading-section">
              Put your logo in front of developers
            </h2>
            <p className="text-muted-foreground mt-2 font-sans text-base text-balance">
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
                      className={cn(
                        buttonVariants({
                          size: "lg",
                          variant: index === 0 ? "default" : "outline",
                        }),
                        BUY
                      )}
                      href={checkoutUrl(
                        tier.product,
                        undefined,
                        `/sponsor?tier=${tier.id}`
                      )}
                    >
                      Sponsor as {tier.name}
                    </a>
                  }
                  badge={index === 0 ? "Largest logo" : undefined}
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
              Dodo Payments, our merchant of record, takes the payment. See the{" "}
              <FootnoteLink href="/terms#sponsorships">terms</FootnoteLink> and{" "}
              <FootnoteLink href="/refunds#sponsorships">
                refund policy
              </FootnoteLink>
              .
            </PlanFootnote>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-[640px] flex-col items-center text-center sm:mt-24">
          <h2 className="heading-section">Platform sponsors</h2>
          <p className="text-muted-foreground mt-2 font-sans text-sm text-balance">
            Products that back {SITE.NAME} through their open-source programs.
          </p>
          <a
            className="bg-card shadow-edge hover:bg-muted mt-6 flex w-full flex-col items-center gap-3 rounded-3xl px-12 py-10 transition-colors"
            href={LINK.VERCEL_OSS}
            rel="noopener noreferrer"
            target="_blank"
          >
            <VercelLogo className="text-5xl" />
            <span className="text-muted-foreground font-sans text-sm">
              Hosting sponsor
            </span>
          </a>
        </div>

        <div className="mt-16 sm:mt-24">
          <h2 className="heading-section text-center">Other ways to help</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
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

        <div className="mx-auto mt-16 flex max-w-[640px] flex-col items-center text-center sm:mt-24">
          <h2 className="heading-section">
            Questions, or need a custom package?
          </h2>
          <p className="text-muted-foreground mt-2 font-sans text-sm text-balance">
            Happy to put something together that fits how your team wants to
            show up.
          </p>
          <a
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "mt-6"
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
