import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * A number in running text: mono with tabular figures, as the site sets every
 * digit, a touch smaller so it sits level with the sans around it.
 */
function Digits({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn("font-mono text-[0.92em] tabular-nums", className)}
      data-slot="digits"
      {...props}
    />
  );
}

export { Digits };
