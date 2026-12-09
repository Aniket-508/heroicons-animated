import type * as React from "react";

import { cn } from "@/lib/utils";

/**
 * The site's raised surface, as the home page's style matrix draws it: a
 * white panel lifted in a tinted tray, with an optional row under it in the
 * tray for what is secondary (a caption, a note, a list). Plain elements,
 * not a Card, so it can hold anything. Use it where something is shown off
 * against what explains it, not as a frame around a whole page section.
 */
function Raised({
  className,
  panelClassName,
  caption,
  captionClassName,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Classes for the white panel. */
  panelClassName?: string;
  /** A row in the tray under the panel. */
  caption?: React.ReactNode;
  /** Classes for that row, replacing its caption styling where they conflict. */
  captionClassName?: string;
}) {
  return (
    <div
      className={cn(
        "bg-secondary/60 flex flex-col rounded-3xl p-1.5",
        className
      )}
      data-slot="raised"
      {...props}
    >
      <div
        className={cn(
          "bg-card text-card-foreground shadow-raised relative flex min-h-0 flex-1 flex-col rounded-2xl text-sm [--card-spacing:--spacing(4)]",
          panelClassName
        )}
        data-slot="raised-panel"
      >
        {children}
      </div>
      {caption && (
        <div
          className={cn(
            "text-muted-foreground flex items-center justify-between gap-4 px-4 pt-2.5 pb-1.5 font-mono text-[11px]",
            captionClassName
          )}
          data-slot="raised-caption"
        >
          {caption}
        </div>
      )}
    </div>
  );
}

export { Raised };
