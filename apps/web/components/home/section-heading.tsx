import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A section's heading: a statement, its second half in grey, and an optional
 * line under it. Left-aligned by default; `center` for the narrow sections.
 */
const SectionHeading = ({
  eyebrow,
  title,
  muted,
  description,
  center = false,
  className,
  as: Heading = "h2",
}: {
  /** A short label over the title. */
  eyebrow?: ReactNode;
  title: ReactNode;
  /** The grey second half of the title. */
  muted?: ReactNode;
  description?: ReactNode;
  center?: boolean;
  className?: string;
  as?: "h1" | "h2";
}) => (
  <div
    className={cn(
      "mb-12 flex max-w-[640px] flex-col",
      center ? "mx-auto items-center text-center" : "items-start",
      className
    )}
  >
    {eyebrow && (
      <p className="text-primary mb-3 font-mono text-xs uppercase">{eyebrow}</p>
    )}
    <Heading
      className={cn(
        "font-sans font-semibold",
        Heading === "h1" ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl"
      )}
    >
      {title}
      {muted && (
        <span className="text-neutral-400 dark:text-neutral-500"> {muted}</span>
      )}
    </Heading>
    {description && (
      <p
        className={cn(
          "text-muted-foreground font-sans text-balance",
          Heading === "h1" ? "mt-5 text-lg" : "mt-4 text-base"
        )}
      >
        {description}
      </p>
    )}
  </div>
);

export { SectionHeading };
