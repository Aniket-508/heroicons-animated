// Still previews of the Pro styles, from the public PNGs `pnpm site` writes.
// Without the Pro set pulled in (see scripts/pull-pro.mjs) there are none, and
// callers show the free styles alone.
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import type * as ProIconsModule from "@/pro/icons";
import type { ProStyle } from "@/pro/icons";

const [proIcons] = Object.values(
  import.meta.glob<typeof ProIconsModule>("../../pro/icons.ts", { eager: true })
);

const HAS_PRO = proIcons !== undefined;

/** An icon's preview as a mask filled with the text colour, so it follows the theme. */
const ProPreview = ({
  name,
  style,
  className,
}: {
  name: string;
  style: ProStyle;
  className?: string;
}) => {
  if (!proIcons) {
    return null;
  }
  const mask = `url(${proIcons.previewUrl("standard", style, name)}) center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={cn("block bg-current", className)}
      style={{ WebkitMask: mask, mask } as CSSProperties}
    />
  );
};

export { HAS_PRO, ProPreview };
