import type { ComponentType } from "react";
import { useState } from "react";

import { HoverIcon } from "@/components/hover-icon";
import { Badge } from "@/components/ui/badge";
import type { IconRef } from "@/lib/site-icons";
import { cn } from "@/lib/utils";

// The Pro preview, when `pnpm site` in the Pro repo has pulled Pro into
// `pro/` (see scripts/pull-pro.mjs). Without it every icon is a free one.
const pulled = import.meta.glob<{
  Preview: ComponentType<{
    variant: "standard";
    style: "outline";
    name: string;
    className?: string;
  }>;
}>("../pro/art.tsx", { eager: true });
const ProPreview = Object.values(pulled)[0]?.Preview;

/**
 * An icon as a page shows it in a list: the animated free icon, playing while
 * `playing`, or a Pro icon's still outline preview (its art stays private).
 */
const IconGlyph = ({
  icon,
  playing = false,
  className,
}: {
  icon: IconRef;
  playing?: boolean;
  className?: string;
}) =>
  icon.pro ? (
    ProPreview && (
      <ProPreview
        className={cn("text-foreground", className)}
        name={icon.name}
        // The Pro preview's drawing style, not a CSS style object.
        // oxlint-disable-next-line react/style-prop-object
        style="outline"
        variant="standard"
      />
    )
  ) : (
    <HoverIcon className={className} name={icon.name} playing={playing} />
  );

/** A link to an icon's page: the icon, its name, and a Pro mark. */
const IconTile = ({ icon }: { icon: IconRef }) => {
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
      {icon.pro && (
        <Badge
          className="text-2xs absolute top-1.5 right-1.5 h-4 px-1.5 font-mono tracking-wider uppercase"
          variant="pro"
        >
          pro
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
const IconTileGrid = ({ icons }: { icons: IconRef[] }) => (
  <div className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-2">
    {icons.map((icon) => (
      <IconTile icon={icon} key={icon.name} />
    ))}
  </div>
);

export { IconGlyph, IconTile, IconTileGrid };
