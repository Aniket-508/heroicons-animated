import { ICONS } from "@heroicons-animated/catalog";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

import { StyleMatrix } from "@/components/home/style-art";
import { Badge, badgeVariants } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { FRAMEWORKS, LINK, PRICING, PRO } from "@/constants";
import { cn } from "@/lib/utils";

const Hero = () => (
  <section className="view-container grid items-center gap-12 pt-14 pb-20 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16 lg:pt-20 lg:pb-28">
    <div className="flex flex-col items-start">
      <a
        className={cn(
          badgeVariants({ variant: "outline" }),
          "mb-7 h-8 gap-2 px-3.5 text-sm"
        )}
        href={LINK.VERCEL_OSS}
        rel="noopener noreferrer"
        target="_blank"
      >
        <span className="text-muted-foreground">Backed by</span>▲ Vercel OSS
        Program
      </a>
      <h1 className="font-sans text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[56px]">
        Icons that move
        <span className="text-neutral-400 dark:text-neutral-500">
          {" "}
          the way they should.
        </span>
      </h1>
      <p className="text-muted-foreground mt-6 max-w-[520px] font-sans text-[17px] leading-relaxed">
        <span className="text-foreground">
          <span className="text-primary">{ICONS.length}</span> Heroicons,
          animated by hand
        </span>{" "}
        with Motion. Free and MIT licensed for React, Vue, Svelte and{" "}
        {FRAMEWORKS.length - 3} more.{" "}
        <span className="text-foreground">
          Pro brings {PRO.ICONS.toLocaleString("en-US")} icons in{" "}
          {PRO.STYLES.length} styles
        </span>
        , standard or sharp corners, and a sound for every icon.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-3">
        <a
          className={cn(
            buttonVariants({ size: "lg" }),
            "group h-12 pr-5 pl-6 text-[15px] shadow-[0_8px_24px_-8px_var(--color-primary)]"
          )}
          href="/icons"
        >
          Browse the icons
          <ArrowRightIcon
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </a>
        <a
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-12 gap-3 pr-1.5 pl-5 text-[15px]"
          )}
          href="/pricing"
        >
          Get Pro
          <Badge className="h-8 px-3 font-mono text-sm" variant="secondary">
            ${PRICING.PERSONAL}
          </Badge>
        </a>
      </div>
      <p className="text-muted-foreground mt-5 font-mono text-xs">
        one-time payment · free tier stays free, forever
      </p>
    </div>
    <StyleMatrix />
  </section>
);

export { Hero };
