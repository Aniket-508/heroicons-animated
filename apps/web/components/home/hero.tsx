import { ICONS } from "@heroicons-animated/catalog";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

import { HoverIcon } from "@/components/home/hover-icon";
import { Playground } from "@/components/home/playground";
import { ProPrice } from "@/components/pro-price";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Digits } from "@/components/ui/digits";
import { PRO } from "@/constants";
import { cn } from "@/lib/utils";

const FIELD = ICONS.filter((_, index) => index % 3 === 0).slice(0, 96);

/** Icons behind the headline, fading out towards it; each plays under the pointer. */
const IconField = () => (
  <div
    aria-hidden="true"
    className="absolute inset-x-0 top-0 hidden h-[520px] grid-cols-[repeat(16,1fr)] content-start gap-y-12 overflow-hidden [mask-image:radial-gradient(ellipse_46%_90%_at_50%_45%,transparent_55%,black_100%),linear-gradient(black_55%,transparent)] mask-intersect pt-10 text-neutral-400 md:grid dark:text-neutral-600"
  >
    {FIELD.map((icon) => (
      <HoverIcon
        className="size-6 justify-self-center"
        key={icon.name}
        name={icon.name}
      />
    ))}
  </div>
);

const Hero = () => (
  <section className="relative">
    <IconField />
    <div className="view-container relative pt-14 pb-20 sm:pt-20">
      <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
        <a
          className="bg-card shadow-edge hover:bg-muted flex h-8 items-center gap-2 rounded-full pr-3 pl-1.5 font-sans text-xs transition-colors"
          href="#pro"
        >
          <Badge>Pro</Badge>
          <span>
            <Digits>{PRO.ICONS.toLocaleString("en-US")}</Digits> icons in{" "}
            <Digits>{PRO.STYLES.length}</Digits> styles
          </span>
          <ArrowRightIcon aria-hidden="true" className="size-3" />
        </a>
        <h1 className="mt-6 font-sans text-5xl font-semibold text-balance sm:text-7xl sm:leading-none">
          Icons that move{" "}
          <span className="text-neutral-400 dark:text-neutral-500">
            the way they should.
          </span>
        </h1>
        <p className="text-muted-foreground mt-6 max-w-[560px] font-sans text-lg text-balance">
          <Digits>{ICONS.length}</Digits> Heroicons, each animated by hand and
          free to use. Copy one into React, Vue, Svelte or whatever you ship.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row sm:gap-3">
          <div className="flex flex-col gap-2.5">
            <a
              className={cn(
                buttonVariants({ size: "lg" }),
                "group h-12 px-6 text-base"
              )}
              href="/icons"
            >
              Browse free icons
              <ArrowRightIcon
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <span className="text-muted-foreground font-sans text-xs">
              MIT licensed, no sign-up
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            <a
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-12 gap-3 pr-2 pl-6 text-base"
              )}
              href="/pricing"
            >
              Get Pro
              <Badge
                className="h-8 gap-1.5 px-3 font-mono text-sm tabular-nums"
                variant="secondary"
              >
                <ProPrice />
              </Badge>
            </a>
            <span className="text-muted-foreground font-sans text-xs">
              One payment, every future update
            </span>
          </div>
        </div>
      </div>
      <Playground />
    </div>
  </section>
);

export { Hero };
