// The landing page's style art. With the Pro set pulled in (see
// scripts/pull-pro.mjs), the bento stack and corner pair show every Pro style
// from its showcase; the hero matrix lives in style-matrix.tsx.
import type { ComponentType } from "react";

import { StyleGlyph } from "@/components/home/glyph";
import { cn } from "@/lib/utils";

export { StyleMatrix } from "@/components/home/style-matrix";

const pulled = import.meta.glob<{
  CornerPair: ComponentType<{ name?: string }>;
  StyleStack: ComponentType<{ name?: string }>;
}>("../../pro/showcase.tsx", { eager: true });
const [pro] = Object.values(pulled);

const FREE_STYLES = ["outline", "solid"] as const;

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
        <span className="text-muted-foreground font-mono text-xs capitalize">
          {label}
        </span>
      </div>
    ))}
  </div>
);

const StyleStack = pro?.StyleStack ?? FreeStyleStack;
const CornerPair = pro?.CornerPair ?? FreeCornerPair;

export { CornerPair, StyleStack };
