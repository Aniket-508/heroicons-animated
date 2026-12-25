import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** A section's title, its second half muted, with a line of support beside it. */
const SectionHeading = ({
  title,
  muted,
  children,
  className,
}: {
  title: string;
  muted: string;
  children?: ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "mb-10 grid items-end gap-4 md:grid-cols-[1fr_minmax(0,380px)] md:gap-12",
      className
    )}
  >
    <h2 className="font-sans text-3xl font-semibold text-balance sm:text-5xl">
      {title}{" "}
      <span className="text-neutral-400 dark:text-neutral-500">{muted}</span>
    </h2>
    {children && (
      <p className="text-muted-foreground font-sans text-base text-pretty">
        {children}
      </p>
    )}
  </div>
);

export { SectionHeading };
