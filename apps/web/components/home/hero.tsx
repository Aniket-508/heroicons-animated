import { ArrowRightIcon } from "@heroicons/react/24/outline";

import { StyleMatrix } from "@/components/home/style-art";
import { ProPrice } from "@/components/pro-price";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Hero = () => (
  <section className="view-container grid items-center gap-12 pt-14 pb-20 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16 lg:pt-20 lg:pb-28">
    <div className="flex flex-col items-start">
      <h1 className="font-sans text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[56px]">
        Icons that move
        <span className="text-neutral-400 dark:text-neutral-500">
          {" "}
          the way they should.
        </span>
      </h1>
      {/* A bold promise, then what it means for the reader's product. */}
      <p className="text-muted-foreground mt-6 max-w-[520px] font-sans text-[17px] leading-relaxed">
        <strong className="text-foreground font-medium">
          Give every click a little life.
        </strong>{" "}
        Every Heroicon is animated by hand to move, and sound, like the thing it
        shows. Drop them into React, Vue, Svelte or any stack you ship.
      </p>
      <p className="text-muted-foreground mt-3 max-w-[520px] font-sans text-[17px] leading-relaxed">
        <strong className="text-foreground font-medium">
          Your coding agent adds them for you.
        </strong>{" "}
        One command from the shadcn registry, already moving.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-3">
        <a
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-12 gap-3 pr-1.5 pl-6 text-[15px]"
          )}
          href="/pricing"
        >
          Get Pro
          <Badge className="bg-primary-foreground/15 text-primary-foreground h-8 gap-1.5 px-3 font-mono text-sm tabular-nums">
            <ProPrice />
          </Badge>
        </a>
        <a
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "group h-12 pr-5 pl-6 text-[15px]"
          )}
          href="/icons"
        >
          Browse the icons
          <ArrowRightIcon
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </div>
    <StyleMatrix />
  </section>
);

export { Hero };
