// The hero's style matrix, as a carousel: the style names stay fixed on the
// left, the icon columns slide one step left at a time, and the centre column
// is lit and plays. With the Pro set pulled in (see scripts/pull-pro.mjs) the
// rows are all six Pro styles; without it, the free outline and solid.
import { ICONS } from "@heroicons-animated/catalog";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";

import { StyleGlyph } from "@/components/home/glyph";
import { HoverIcon } from "@/components/hover-icon";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type * as ProIconsModule from "@/pro/icons";
import type { FreeSet, Motion, Showcase } from "@/pro/icons";
import type * as ProMotionModule from "@/pro/src/runtime/motion";

interface HeroArt {
  free: FreeSet;
  showcase: Showcase;
}

// Globs, not imports: the Pro set is only there once pulled. The hero art is a
// small showcase snapshot written by pull-pro, so the first paint has it on
// the server instead of fetching the full set in the browser.
const [proArtModule] = Object.values(
  import.meta.glob<{ default: HeroArt }>("../../pro/hero-art.json", {
    eager: true,
  })
);
const proArt = proArtModule?.default;
const [proIcons] = Object.values(
  import.meta.glob<typeof ProIconsModule>("../../pro/icons.ts", { eager: true })
);
const [proMotion] = Object.values(
  import.meta.glob<typeof ProMotionModule>("../../pro/src/runtime/motion.ts", {
    eager: true,
  })
);

const SHOWCASE = [
  "bell",
  "heart",
  "rocket-launch",
  "envelope",
  "lock-closed",
  "camera",
  "musical-note",
  "sparkles",
];
const FREE_NAMES = SHOWCASE.filter((name) =>
  ICONS.some((icon) => icon.name === name)
);
const PRO_NAMES = proArt
  ? SHOWCASE.filter((name) => proArt.free.svgs.outline[name])
  : [];
const FREE_STYLES = ["outline", "solid"] as const;
const PRO_STYLES = proIcons?.STYLES ?? [];

const CYCLE_MS = 1800;
/** Column width, in px. */
const COLUMN = 56;
/** Columns drawn either side of the centre; the rest wait off-screen. */
const REACH = 6;

const wrap = (index: number, count: number) =>
  ((index % count) + count) % count;

interface CellProps {
  /** One cell: an icon in a style, playing while its column is lit. */
  index: number;
  lit: boolean;
  name: string;
  style: string;
}

interface CarouselProps {
  Cell: ComponentType<CellProps>;
  footer: ReactNode;
  names: string[];
  styles: readonly string[];
}

/**
 * The carousel. Each column keeps its absolute index as its key, so stepping
 * slides it rather than remounting it. Pointing at a column (hover or focus)
 * pauses the slide and glides the lit strip to it; leaving glides it back to
 * the centre and the slide resumes.
 */
const Carousel = ({ Cell, footer, names, styles }: CarouselProps) => {
  const [step, setStep] = useState(0);
  // The column under the pointer, by absolute index; null when nothing is.
  const [pointed, setPointed] = useState<number | null>(null);
  const count = names.length;
  const lit = pointed ?? step;

  useEffect(() => {
    if (
      pointed !== null ||
      count === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(
      () => setStep((current) => current + 1),
      CYCLE_MS
    );
    return () => window.clearInterval(timer);
  }, [pointed, count]);

  const columns = count
    ? Array.from({ length: REACH * 2 + 1 }, (_, slot) => step - REACH + slot)
    : [];

  return (
    <div className="bg-secondary/60 rounded-3xl p-1">
      <Card
        className="relative flex-row gap-0 overflow-hidden rounded-2xl py-3 sm:py-4"
        onMouseLeave={() => setPointed(null)}
      >
        <div className="flex w-24 shrink-0 flex-col pl-4 sm:pl-6">
          {styles.map((style) => (
            <div
              className="text-muted-foreground flex h-14 items-center font-sans text-xs capitalize"
              key={style}
            >
              {style}
            </div>
          ))}
        </div>
        <div
          className="relative min-w-0 flex-1 mask-x-from-75%"
          style={{ height: styles.length * COLUMN }}
        >
          <div
            aria-hidden="true"
            className="bg-primary/8 dark:bg-primary/15 pointer-events-none absolute inset-y-0 rounded-lg transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              left: `calc(50% - ${COLUMN / 2}px)`,
              transform: `translateX(${(lit - step) * COLUMN}px)`,
              width: COLUMN,
            }}
          />
          {columns.map((index) => {
            const name = names[wrap(index, count)];
            const isLit = index === lit;
            return (
              <div
                className="absolute inset-y-0 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                key={index}
                onMouseEnter={() => setPointed(index)}
                style={{
                  left: `calc(50% - ${COLUMN / 2}px)`,
                  transform: `translateX(${(index - step) * COLUMN}px)`,
                  width: COLUMN,
                }}
              >
                {styles.map((style, row) => (
                  <button
                    aria-label={`${name}, ${style}`}
                    className={cn(
                      "flex h-14 w-full items-center justify-center transition-colors duration-300 outline-none",
                      isLit ? "text-primary" : "text-foreground/85"
                    )}
                    key={style}
                    onBlur={() => setPointed(null)}
                    onFocus={() => setPointed(index)}
                    tabIndex={row === 0 && Math.abs(index - step) <= 2 ? 0 : -1}
                    type="button"
                  >
                    <Cell index={index} lit={isLit} name={name} style={style} />
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </Card>
      {/* Words in the sans, numbers in the mono. */}
      <div className="text-muted-foreground flex items-center justify-between gap-4 px-3 pt-3 pb-2 font-sans text-sm">
        <span className="text-foreground shrink-0 capitalize">
          {names[wrap(lit, count)]?.replaceAll("-", " ")}
        </span>
        <span className="truncate">{footer}</span>
      </div>
    </div>
  );
};

/** A free cell: the outline icon plays, the solid stays still. */
const FreeCell = ({ name, style, lit }: CellProps) =>
  style === "outline" ? (
    <HoverIcon className="size-6" name={name} playing={lit} />
  ) : (
    <StyleGlyph className="size-6" name={name} variant="solid" />
  );

/** The free carousel: outline (animated) and solid. */
const FreeStyleMatrix = () => (
  <Carousel
    Cell={FreeCell}
    footer={
      <>
        <span className="text-primary font-mono tabular-nums">
          {ICONS.length}
        </span>{" "}
        free icons
      </>
    }
    names={FREE_NAMES}
    styles={FREE_STYLES}
  />
);

/** A Pro SVG that plays its motion whenever `playing` turns on. */
const MovingSvg = ({
  svg,
  motion,
  playing,
  prefix,
  className,
}: {
  svg: string;
  motion?: Motion;
  playing: boolean;
  prefix: string;
  className?: string;
}) => {
  const box = useRef<HTMLSpanElement>(null);
  const markup = useMemo(
    () => ({ __html: proIcons?.withIds(svg, prefix) ?? svg }),
    [svg, prefix]
  );
  useEffect(() => {
    const target = box.current?.querySelector("svg");
    if (playing && target && motion && proMotion) {
      proMotion.playMotion(target, motion.motion, motion.layers);
    }
  }, [playing, motion]);
  return (
    <span
      className={cn(
        "flex size-6 shrink-0 items-center justify-center [&_svg]:size-full",
        className
      )}
      // oxlint-disable-next-line react/no-danger -- Pro SVG shipped with the project
      dangerouslySetInnerHTML={markup}
      ref={box}
    />
  );
};

/**
 * A showcase icon in any Pro style, from the snapshot bundled at build time.
 * Without the Pro set it is the free animated outline.
 */
const StyleIcon = ({
  name,
  variant,
  playing,
  prefix,
  className,
}: {
  name: string;
  variant: string;
  playing: boolean;
  /** Unique on the page: the SVG's gradients are referenced by it. */
  prefix: string;
  className?: string;
}) => {
  if (!proArt) {
    return <HoverIcon className={className} name={name} playing={playing} />;
  }
  const svg =
    variant === "outline" || variant === "solid"
      ? proArt.free.svgs[variant][name]
      : proArt.showcase.styles[variant as keyof Showcase["styles"]]?.[name];
  return svg ? (
    <MovingSvg
      className={className}
      motion={proArt.free.motion[name]}
      playing={playing}
      prefix={prefix}
      svg={svg}
    />
  ) : null;
};

const ProCell = ({ index, lit, name, style }: CellProps) => (
  <StyleIcon
    name={name}
    playing={lit}
    prefix={`hero-${style}-${name}-${index}`}
    variant={style}
  />
);

/** The Pro carousel: every showcase icon in all six styles. */
const ProStyleMatrix = () => (
  <Carousel
    Cell={ProCell}
    footer={
      <>
        Every icon in{" "}
        <span className="font-mono tabular-nums">{PRO_STYLES.length}</span>{" "}
        styles
      </>
    }
    names={PRO_NAMES}
    styles={PRO_STYLES}
  />
);

const StyleMatrix =
  proArt && proIcons && proMotion ? ProStyleMatrix : FreeStyleMatrix;

export { StyleIcon, StyleMatrix };
