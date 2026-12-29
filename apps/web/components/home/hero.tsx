import { StyleMatrix } from "@/components/home/style-art";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { PRICING } from "@/constants";
import { cn } from "@/lib/utils";

const Hero = () => (
  <section className="view-container grid items-center gap-12 pt-10 pb-8 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16 lg:pt-16 lg:pb-12">
    <div className="flex flex-col items-start">
      <h1 className="heading-page">
        Icons that move
        <span className="text-neutral-400 dark:text-neutral-500">
          {" "}
          the way they should.
        </span>
      </h1>
      {/* A bold promise, then what it means for the reader's product. */}
      <p className="text-muted-foreground mt-4 max-w-[520px] font-sans text-base text-balance sm:text-lg">
        <strong className="text-foreground font-medium">
          Give every click a little life.
        </strong>{" "}
        Every Heroicon is animated by hand to move, and sound, like the thing it
        shows. Drop them into React, Vue, Svelte or any stack you ship.
      </p>
      <p className="text-muted-foreground mt-3 max-w-[520px] font-sans text-base text-balance sm:text-lg">
        <strong className="text-foreground font-medium">
          Your coding agent adds them for you.
        </strong>{" "}
        One command from the shadcn registry, already moving.
      </p>
      <div className="mt-8 flex items-center gap-3">
        <a
          className={cn(
            buttonVariants({ size: "lg" }),
            "gap-2 pr-1.5 text-base"
          )}
          href="/pricing"
        >
          Get Pro
          <Badge className="bg-primary-foreground/15 text-primary-foreground h-7 px-2.5 font-mono text-sm tabular-nums">
            ${PRICING.PERSONAL}
          </Badge>
        </a>
        <a
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "text-base"
          )}
          href="/icons"
        >
          Browse icons
        </a>
      </div>
    </div>
    <StyleMatrix />
  </section>
);

export { Hero };
