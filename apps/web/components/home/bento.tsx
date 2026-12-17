import { ICONS } from "@heroicons-animated/catalog";
import type { ReactNode } from "react";

import { StyleGlyph } from "@/components/home/glyph";
import { SectionHeading } from "@/components/home/section-heading";
import { CornerPair, StyleStack } from "@/components/home/style-art";
import { HoverIcon } from "@/components/hover-icon";
import { Badge } from "@/components/ui/badge";
import { CardDescription, CardTitle } from "@/components/ui/card";
import { Digits } from "@/components/ui/digits";
import { Raised } from "@/components/ui/raised";
import { PRO } from "@/constants";
import { cn } from "@/lib/utils";

/** A feature: its visual centred in the panel, its title and line left-aligned below. */
const Tile = ({
  title,
  body,
  visual,
  pro = false,
  className,
}: {
  title: ReactNode;
  body: ReactNode;
  visual: ReactNode;
  /** A Pro feature: tagged beside its title. */
  pro?: boolean;
  className?: string;
}) => (
  <Raised
    caption={
      <div>
        <CardTitle className="flex items-center gap-2 font-normal">
          <h3>{title}</h3>
          {pro && (
            <Badge className="text-2xs h-4 px-1.5" variant="secondary">
              PRO
            </Badge>
          )}
        </CardTitle>
        <CardDescription className="mt-1.5 text-sm">{body}</CardDescription>
      </div>
    }
    captionClassName="text-foreground block flex-1 px-5 pt-4 pb-3.5 font-sans text-sm"
    className={className}
    // A fixed height, so every panel in a row matches whatever its caption.
    panelClassName="h-56 flex-none overflow-hidden"
  >
    <div className="relative flex h-full items-center justify-center overflow-hidden">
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
    <div className="text-muted-foreground text-2xs flex w-[232px] justify-between font-mono">
      <span>0 s</span>
      <span>0.6 s</span>
    </div>
  </div>
);

const SoundWave = () => (
  <div className="flex items-center gap-5 text-neutral-900 dark:text-neutral-100">
    <HoverIcon className="size-9" name="speaker-wave" playing />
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

const Bento = () => (
  <section className="view-container py-24">
    <SectionHeading
      description={
        <>
          The free outline and solid Heroicons, and with Pro{" "}
          <Digits>{PRO.NEW_ICONS.toLocaleString("en-US")}</Digits> more drawn in
          their style, in every style and corner, each with its own motion and
          sound.
        </>
      }
      eyebrow="Library"
      muted="Lots of care."
      title="Small icons."
    />
    <div className="grid gap-3 md:grid-cols-3">
      <Tile
        body="Every icon moves its own way, drawn by hand. Hover any of them."
        className="md:col-span-2"
        title={
          <>
            <Digits>{PRO.ICONS.toLocaleString("en-US")}</Digits> icons, all
            animated
          </>
        }
        visual={<IconWall />}
      />
      <Tile
        body="Outline and solid, plus duostroke, duosolid, contrast and glass with Pro, all from one drawing."
        pro
        title={
          <>
            <Digits>{PRO.STYLES.length}</Digits> styles
          </>
        }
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
        body="A short, quiet sound for every icon, synthesised in the browser and off until you turn it on."
        title="Sound design"
        visual={<SoundWave />}
      />
    </div>
  </section>
);

export { Bento };
