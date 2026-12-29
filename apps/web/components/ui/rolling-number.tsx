import { SoftRoll } from "softroll";
import type { SoftRollProps } from "softroll";

import { cn } from "@/lib/utils";

// All digits roll together: these numbers follow a click or a search, and the
// default stagger would leave them a beat behind.
const MOTION = { stagger: 0 };

/**
 * A number that rolls to its new value. The server renders it as plain text.
 * `relative` contains the copy SoftRoll keeps for screen readers.
 */
const RollingNumber = ({ className, ...props }: SoftRollProps) => (
  <SoftRoll
    className={cn("relative whitespace-nowrap tabular-nums", className)}
    motion={MOTION}
    {...props}
  />
);

export { RollingNumber };
