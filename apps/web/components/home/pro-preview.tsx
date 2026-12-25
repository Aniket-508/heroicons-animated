// Still previews of the Pro styles, from the public PNGs `pnpm site` writes.
// Without the Pro set pulled in (see scripts/pull-pro.mjs) there are none, and
// callers show the free styles alone.
import type { CSSProperties } from "react";

import type { PRO } from "@/constants";
import { cn } from "@/lib/utils";

type ProStyle = (typeof PRO.STYLES)[number];

/** What this file uses of the Pro module, typed here so it checks without it. */
interface ProPreviews {
  previewUrl: (variant: "standard", style: ProStyle, name: string) => string;
}

const [proIcons] = Object.values(
  import.meta.glob<ProPreviews>("../../pro/icons.ts", { eager: true })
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
export type { ProStyle };
