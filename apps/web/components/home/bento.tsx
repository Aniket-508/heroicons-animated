import { CATEGORIES, ICONS } from "@heroicons-animated/catalog";
import { SpeakerWaveIcon } from "@heroicons/react/24/outline";
import type { ReactNode } from "react";

import { StyleGlyph } from "@/components/home/glyph";
import { HoverIcon } from "@/components/home/hover-icon";
import { CornerPair, StyleStack } from "@/components/home/style-art";
import { Badge } from "@/components/ui/badge";
import { CardDescription, CardTitle } from "@/components/ui/card";
import { Raised } from "@/components/ui/raised";
import { FRAMEWORKS, PRO, SITE } from "@/constants";
import { FORMATS } from "@/lib/formats";
import { cn } from "@/lib/utils";

const Tile = ({
  title,
  body,
  visual,
  className,
  pro = false,
}: {
  title: string;
  body: ReactNode;
  visual: ReactNode;
  className?: string;
  pro?: boolean;
}) => (
  <Raised
    caption={
      <div>
        <CardTitle className="flex items-center gap-2 font-normal">
          <h3>{title}</h3>
          {pro && (
            <Badge className="bg-primary/10 text-primary" variant="secondary">
              Pro
            </Badge>
          )}
        </CardTitle>
        <CardDescription className="mt-1.5 text-sm/relaxed">
          {body}
        </CardDescription>
      </div>
    }
    captionClassName="text-foreground block px-5 pt-4 pb-3.5 font-sans text-sm"
    className={className}
    panelClassName="overflow-hidden"
  >
    <div className="relative flex min-h-[200px] flex-1 items-center justify-center overflow-hidden">
      {visual}
    </div>
  </Raised>
);

/** Three rows of icons drifting in opposite directions. */
const IconWall = () => {
  // Every 11th icon from three offsets, so each row spans all categories.
  const rows = [0, 4, 8].map((offset) =>
    ICONS.filter((_, index) => index % 11 === offset)
  );

  return (
    <div className="flex w-full flex-col gap-5 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] py-8 text-neutral-800 dark:text-neutral-200">
      {rows.map((icons, row) => (
        <div className="flex overflow-hidden" key={icons[0].name}>
          <div
            className={cn(
              "flex shrink-0 gap-7 pr-7 motion-reduce:animate-none",
              row === 1 ? "animate-marquee-reverse" : "animate-marquee"
            )}
            style={
              {
                "--marquee-duration": `${60 + row * 12}s`,
              } as React.CSSProperties
            }
          >
            {[...icons, ...icons].map((icon, index) => (
              <HoverIcon
                className="size-7 shrink-0"
                key={`${icon.name}-${index < icons.length ? "a" : "b"}`}
                name={icon.name}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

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
    <div className="relative flex w-[232px] items-center justify-between">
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
    <div className="text-muted-foreground flex w-[232px] justify-between font-mono text-[10px]">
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
  <div className="flex w-full flex-col gap-2 overflow-x-auto px-7 py-8 font-mono text-[12px] sm:text-[13px] [&>code]:whitespace-nowrap">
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

const FormatCloud = () => (
  <div className="flex max-w-[300px] flex-wrap justify-center gap-1.5 px-6 pt-6">
    {FORMATS.map((format) => (
      <Badge className="font-mono" key={format.id} variant="secondary">
        {format.label}
      </Badge>
    ))}
  </div>
);

const Bento = () => (
  <section className="view-container py-24">
    <div className="mb-12 max-w-[560px]">
      <p className="text-primary font-mono text-xs tracking-wider uppercase">
        What you get
      </p>
      <h2 className="mt-3 font-sans text-[32px] leading-tight font-semibold tracking-[-0.035em] sm:text-[40px]">
        Small icons.{" "}
        <span className="text-neutral-400 dark:text-neutral-500">
          Lots of care.
        </span>
      </h2>
    </div>
    <div className="grid gap-3 md:grid-cols-3">
      <Tile
        body={`${ICONS.length} Heroicons free across ${CATEGORIES.length} categories, and ${PRO.NEW_ICONS.toLocaleString("en-US")} more drawn in their style with Pro. Hover any of them.`}
        className="md:col-span-2"
        title={`${PRO.ICONS.toLocaleString("en-US")} icons, all animated`}
        visual={<IconWall />}
      />
      <Tile
        body={`Outline and solid are free. ${PRO.STYLES.slice(2, -1).join(", ")} and ${PRO.STYLES.at(-1)} come with Pro.`}
        title={`${PRO.STYLES.length} styles`}
        visual={<StyleStack />}
      />
      <Tile
        body="A bell swings, a rocket lifts off, a heart beats. Never a stock wiggle."
        title="A motion for each one"
        visual={<MotionFrames />}
      />
      <Tile
        body="Every icon in Heroicons' rounded corners, or redrawn with sharp ones."
        pro
        title="Standard or sharp"
        visual={<CornerPair />}
      />
      <Tile
        body="A short, quiet sound for every icon, off until you turn it on."
        pro
        title="Sound design"
        visual={<SoundWave />}
      />
      <Tile
        body={`Components for ${FRAMEWORKS.slice(0, -1).join(", ")} and ${FRAMEWORKS.at(-1)}, plus plain SVG and a shadcn registry.`}
        className="md:col-span-2"
        title="Made for code"
        visual={<CodeChips />}
      />
      <Tile
        body="Copy the SVG or a component for your framework, in JavaScript or TypeScript, straight from the library."
        title={`${PRO.FORMATS} ways to copy`}
        visual={<FormatCloud />}
      />
    </div>
  </section>
);

export { Bento };
