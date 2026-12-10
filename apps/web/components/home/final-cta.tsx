import { ICONS } from "@heroicons-animated/catalog";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

import { HoverIcon } from "@/components/home/hover-icon";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Digits } from "@/components/ui/digits";
import { cn } from "@/lib/utils";

const WALL = ICONS.filter((_, index) => index % 4 === 1).slice(0, 72);

const FinalCta = () => (
  <section className="view-container py-24">
    <Card className="relative rounded-3xl px-6 py-20 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-[repeat(auto-fill,minmax(56px,1fr))] content-center gap-y-6 [mask-image:radial-gradient(ellipse_at_center,transparent_25%,black_75%)] text-neutral-300 dark:text-neutral-700"
      >
        {WALL.map((icon) => (
          <HoverIcon
            className="size-6 justify-self-center"
            key={icon.name}
            name={icon.name}
          />
        ))}
      </div>
      <div className="pointer-events-none relative flex flex-col items-center">
        <h2 className="font-sans text-[32px] leading-tight font-semibold tracking-[-0.035em] sm:text-[48px]">
          Make your interface
          <br />
          <span className="text-primary">feel alive.</span>
        </h2>
        <p className="text-muted-foreground mt-4 max-w-[420px] font-sans text-base">
          <Digits>{ICONS.length}</Digits> animated icons with sound, free and
          MIT licensed. Pro adds every style and corner.
        </p>
        <div className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3">
          <a
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 px-6 text-[15px]"
            )}
            href="/pricing"
          >
            Get Pro
          </a>
          <a
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "group h-12 pr-5 pl-6 text-[15px]"
            )}
            href="/icons"
          >
            Browse the library
            <ArrowRightIcon
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </Card>
  </section>
);

export { FinalCta };
