// The landing page's style art. With the Pro set pulled in (see
// scripts/pull-pro.mjs), the hero matrix and the bento stack show every Pro
// style from its showcase; without it, the free outline and solid art.
import { ICONS } from "@heroicons-animated/catalog";
import { useEffect, useState } from "react";
import type { ComponentType, CSSProperties } from "react";

import { StyleGlyph } from "@/components/home/glyph";
import { HoverIcon } from "@/components/home/hover-icon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const pulled = import.meta.glob<{
  CornerPair: ComponentType<{ name?: string }>;
  StyleMatrix: ComponentType;
  StyleStack: ComponentType<{ name?: string }>;
}>("../../pro/showcase.tsx", { eager: true });
const [pro] = Object.values(pulled);

const MATRIX = [
  "bell",
  "heart",
  "rocket-launch",
  "envelope",
  "lock-closed",
  "camera",
  "musical-note",
  "sparkles",
].filter((name) => ICONS.some((icon) => icon.name === name));
const FREE_STYLES = ["outline", "solid"] as const;
const CYCLE_MS = 1800;

/** The free matrix: outline (animated) and solid, one column lit at a time. */
const FreeStyleMatrix = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(
      () => setActive((index) => (index + 1) % MATRIX.length),
      CYCLE_MS
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div className="bg-secondary/60 rounded-3xl p-1.5">
      <Card
        className="relative gap-0 overflow-hidden rounded-2xl px-4 py-3 sm:px-6 sm:py-4"
        onMouseLeave={() => setPaused(false)}
      >
        <div className="grid grid-cols-[84px_repeat(8,minmax(0,1fr))]">
          <div
            aria-hidden="true"
            className="bg-primary/8 dark:bg-primary/15 pointer-events-none col-start-(--col) row-span-2 row-start-1 rounded-lg"
            style={{ "--col": active + 2 } as CSSProperties}
          />
          {FREE_STYLES.map((style, row) => (
            <div className="contents" key={style}>
              <div
                className="text-muted-foreground col-start-1 flex h-14 items-center font-sans text-xs capitalize"
                style={{ gridRowStart: row + 1 }}
              >
                {style}
              </div>
              {MATRIX.map((name, column) => (
                <Button
                  aria-label={`${name}, ${style}`}
                  className={cn(
                    "h-14 w-full rounded-none hover:bg-transparent",
                    column === active
                      ? "text-primary hover:text-primary"
                      : "text-foreground/85"
                  )}
                  key={name}
                  onMouseEnter={() => {
                    setPaused(true);
                    setActive(column);
                  }}
                  style={{ gridColumnStart: column + 2, gridRowStart: row + 1 }}
                  tabIndex={row === 0 ? 0 : -1}
                  variant="ghost"
                >
                  {style === "outline" ? (
                    <HoverIcon
                      className="size-6"
                      name={name}
                      playing={column === active}
                    />
                  ) : (
                    <StyleGlyph
                      className="size-6"
                      name={name}
                      variant="solid"
                    />
                  )}
                </Button>
              ))}
            </div>
          ))}
        </div>
      </Card>
      {/* Words in the sans, numbers in the mono. */}
      <div className="text-muted-foreground flex items-center justify-between gap-4 px-4 pt-2.5 pb-1.5 font-sans text-xs">
        <span className="text-foreground shrink-0 capitalize">
          {MATRIX[active]?.replaceAll("-", " ")}
        </span>
        <span className="truncate">
          <span className="text-primary font-mono tabular-nums">
            {ICONS.length}
          </span>{" "}
          free icons
        </span>
      </div>
    </div>
  );
};

/** The free stack: one icon in outline and solid. */
const FreeStyleStack = ({ name = "heart" }: { name?: string }) => (
  <div className="flex items-center text-neutral-900 dark:text-neutral-100">
    {FREE_STYLES.map((style, index) => (
      <StyleGlyph
        className={cn("size-16", index > 0 && "-ml-5")}
        key={style}
        name={name}
        variant={style}
      />
    ))}
  </div>
);

/** Without the Pro art: a rounded corner beside a sharp one. */
const FreeCornerPair = () => (
  <div className="flex items-center gap-6 text-neutral-900 dark:text-neutral-100">
    {[
      { label: "standard", shape: "rounded-tl-[20px]" },
      { label: "sharp", shape: "rounded-none" },
    ].map(({ label, shape }) => (
      <div className="flex flex-col items-center gap-3" key={label}>
        <span
          className={cn(
            "size-14 border-t-4 border-l-4 border-solid border-current",
            shape
          )}
        />
        <span className="text-muted-foreground font-mono text-[11px] capitalize">
          {label}
        </span>
      </div>
    ))}
  </div>
);

const StyleMatrix = pro?.StyleMatrix ?? FreeStyleMatrix;
const StyleStack = pro?.StyleStack ?? FreeStyleStack;
const CornerPair = pro?.CornerPair ?? FreeCornerPair;

export { CornerPair, StyleMatrix, StyleStack };
