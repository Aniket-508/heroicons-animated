import type { IconState } from "@heroicons-animated/catalog";
import type { ComponentType } from "react";
import { useState } from "react";

import { HoverIcon } from "@/components/hover-icon";
import { Badge } from "@/components/ui/badge";
import type { IconRef } from "@/lib/site-icons";
import { cn } from "@/lib/utils";

// The Pro icon, when `pnpm site` in the Pro repo has pulled Pro into `pro/`
// (see scripts/pull-pro.mjs). Without it every icon is a free one.
const pulled = import.meta.glob<{
  ShowcaseIcon: ComponentType<{
    name: string;
    playing?: boolean;
    className?: string;
  }>;
}>("../pro/art.tsx", { eager: true });
const ProIcon = Object.values(pulled)[0]?.ShowcaseIcon;

/**
 * An icon as a page shows it in a list: the animated free icon, playing while
 * `playing`; a Pro icon marked `showcase` (a collection's), playing likewise
 * in its outline; or any other Pro icon's still outline preview (its art
 * stays private).
 */
const IconGlyph = ({
  icon,
  playing = false,
  className,
  state,
}: {
  icon: IconRef;
  playing?: boolean;
  className?: string;
  /** For a free icon with states. */
  state?: IconState;
}) =>
  icon.pro ? (
    ProIcon && (
      <ProIcon
        className={cn("text-foreground", className)}
        name={icon.name}
        playing={playing}
      />
    )
  ) : (
    <HoverIcon
      className={className}
      name={icon.name}
      playing={playing}
      state={state}
    />
  );

/** Which icons carry a mark: the Pro ones, or the free ones where most are Pro. */
type TileMark = "free" | "pro";

/** A link to an icon's page: the icon, its name, and its mark. */
const IconTile = ({
  icon,
  mark = "pro",
}: {
  icon: IconRef;
  mark?: TileMark;
}) => {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      className="bg-card shadow-edge hover:bg-muted relative flex min-w-0 flex-col items-center gap-3 rounded-2xl px-2 pt-5 pb-3 transition-colors"
      href={`/icons/${icon.name}`}
      onBlur={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {(mark === "pro") === Boolean(icon.pro) && (
        <Badge
          className="absolute top-1.5 right-1.5 h-4 px-1.5"
          variant={mark === "pro" ? "pro" : "secondary"}
        >
          {mark === "pro" ? "Pro" : "Free"}
        </Badge>
      )}
      <IconGlyph className="size-7" icon={icon} playing={hovered} />
      <span className="text-muted-foreground w-full truncate text-center font-mono text-xs">
        {icon.name}
      </span>
    </a>
  );
};

/** Icon tiles in as many columns as fit. */
const IconTileGrid = ({
  icons,
  mark,
}: {
  icons: IconRef[];
  mark?: TileMark;
}) => (
  <div className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-2">
    {icons.map((icon) => (
      <IconTile icon={icon} key={icon.name} mark={mark} />
    ))}
  </div>
);

export { IconGlyph, IconTile, IconTileGrid };
