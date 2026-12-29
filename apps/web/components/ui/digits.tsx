import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * A number in running text, with tabular figures so it keeps its width as it
 * changes.
 */
function Digits({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn("tabular-nums", className)}
      data-slot="digits"
      {...props}
    />
  );
}

export { Digits };
