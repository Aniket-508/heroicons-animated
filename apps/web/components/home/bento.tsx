import { SpeakerWaveIcon } from "@heroicons/react/24/outline";
import type { ReactNode } from "react";

import { StyleGlyph } from "@/components/home/glyph";
import { SectionHeading } from "@/components/home/section-heading";
import { CornerPair, StyleMatrix } from "@/components/home/style-art";
import { CardDescription, CardTitle } from "@/components/ui/card";
import { Digits } from "@/components/ui/digits";
import { Raised } from "@/components/ui/raised";
import { PRO, SITE } from "@/constants";
import { cn } from "@/lib/utils";

/** A feature: its visual centred in the panel, its title and line left-aligned below. */
const Tile = ({
  title,
  body,
  visual,
  className,
}: {
  title: ReactNode;
  body: ReactNode;
  visual: ReactNode;
  className?: string;
}) => (
  <Raised
    caption={
      <div>
        <CardTitle className="font-normal">
          <h3>{title}</h3>
        </CardTitle>
        <CardDescription className="mt-1.5 text-sm/relaxed">
          {body}
        </CardDescription>
      </div>
    }
    captionClassName="text-foreground block flex-1 px-5 pt-4 pb-3.5 font-sans text-sm"
    className={className}
    // A fixed height, so every panel in a row matches whatever its caption.
    panelClassName="h-[220px] flex-none overflow-hidden"
  >
    <div className="relative flex h-full items-center justify-center overflow-hidden">
      {visual}
    </div>
  </Raised>
);

/** Five frames of a bell's swing on a timeline. */
const MotionFrames = () => (
  <div className="flex flex-col items-center gap-4">
    <div className="flex items-end gap-5 text-neutral-900 dark:text-neutral-100">
      {[-18, -8, 14, 6, 0].map((angle, index) => (
        <span
          className={cn(
            "origin-top",
            index === 0 || index === 4 ? "opacity-30" : "opacity-100"
          )}
          key={angle}
          style={{ transform: `rotate(${angle}deg)` }}
        >
          <StyleGlyph className="size-8" name="bell" variant="solid" />
        </span>
      ))}
    </div>
    <div className="relative flex w-[210px] items-center justify-between">
      <span className="absolute inset-x-0 h-px bg-neutral-300 dark:bg-neutral-700" />
      {[0, 1, 2, 3, 4].map((dot) => (
        <span
          className={cn(
            "relative size-1.5 rounded-full",
            dot === 0 || dot === 4
              ? "bg-neutral-300 dark:bg-neutral-700"
              : "bg-neutral-900 dark:bg-neutral-100"
          )}
          key={dot}
        />
      ))}
    </div>
    <div className="text-muted-foreground text-2xs flex w-[210px] justify-between font-mono">
      <span>0 s</span>
      <span>0.6 s</span>
    </div>
  </div>
);

const SoundWave = () => (
  <div className="flex items-center gap-5 text-neutral-900 dark:text-neutral-100">
    <SpeakerWaveIcon aria-hidden="true" className="size-9" />
    <div className="flex h-12 items-center gap-1">
      {[0.2, 0.5, 0.8, 0.35, 0.65, 0.1, 0.45, 0.9, 0.3].map((delay) => (
        <span
          className="animate-wave bg-primary h-full w-1 rounded-full motion-reduce:animate-none"
          key={delay}
          style={{ animationDelay: `-${delay}s` }}
        />
      ))}
    </div>
  </div>
);

const CodeChips = () => (
  <div className="scroll-fade-x no-scrollbar flex w-full flex-col gap-2 overflow-x-auto px-7 py-8 font-mono text-xs sm:text-sm [&>code]:whitespace-nowrap">
    <code className="bg-muted w-fit rounded-lg px-3.5 py-2">
      <span className="text-muted-foreground">$</span> npx shadcn@latest add{" "}
      {SITE.URL.replace("https://", "")}/r/bell.json
    </code>
    <code className="bg-muted w-fit rounded-lg px-3.5 py-2">
      <span className="text-primary">import</span> {"{ BellIcon }"}{" "}
      <span className="text-primary">from</span>{" "}
      &quot;@heroicons-animated/react&quot;
    </code>
    <code className="bg-muted w-fit rounded-lg px-3.5 py-2">
      {"<BellIcon size={24} />"}
    </code>
  </div>
);

const Bento = () => (
  <section className="view-container py-20">
    <SectionHeading muted="Lots of care." title="Small icons.">
      Drawn, timed and voiced one at a time, then packaged so adding one takes a
      single command.
    </SectionHeading>
    <div className="grid gap-3 lg:grid-cols-[1fr_minmax(0,600px)]">
      <Raised panelClassName="justify-between gap-10 p-6 sm:p-8">
        <div>
          <h3 className="font-sans text-2xl font-semibold text-balance">
            One drawing, <Digits>{PRO.STYLES.length}</Digits> styles
          </h3>
          <p className="text-muted-foreground mt-3 font-sans text-base text-pretty">
            Go from a quiet outline in the sidebar to glass on the landing page
            without changing library. The motion stays the same in all of them.
          </p>
        </div>
        <CornerPair />
        <p className="text-muted-foreground font-sans text-sm">
          Outline and solid are free. The other styles and sharp corners come
          with Pro.
        </p>
      </Raised>
      <StyleMatrix />
    </div>
    <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
      <Tile
        body="A bell swings, a rocket lifts off, a heart beats. Never a stock wiggle."
        title="A motion for each one"
        visual={<MotionFrames />}
      />
      <Tile
        body="A short, quiet sound for every icon, off until you turn it on."
        title="Sound design"
        visual={<SoundWave />}
      />
      <Tile
        body="Add icons from the shadcn registry, or ask your coding agent to do it."
        className="md:col-span-2"
        title="Yours in one command"
        visual={<CodeChips />}
      />
    </div>
  </section>
);

export { Bento };
