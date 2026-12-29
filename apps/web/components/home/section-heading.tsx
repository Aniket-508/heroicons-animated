import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A section's heading: a statement, its second half in grey, and an optional
 * line under it. Left-aligned by default; `center` for the narrow sections.
 */
const SectionHeading = ({
  title,
  muted,
  description,
  center = false,
  className,
  as: Heading = "h2",
}: {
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
      "mb-6 flex max-w-[640px] flex-col",
      center ? "mx-auto items-center text-center" : "items-start",
      className
    )}
  >
    <Heading className={Heading === "h1" ? "heading-page" : "heading-section"}>
      {title}
      {muted && (
        <span className="text-neutral-400 dark:text-neutral-500"> {muted}</span>
      )}
    </Heading>
    {description && (
      <p
        className={cn(
          "text-muted-foreground font-sans text-balance",
          Heading === "h1" ? "mt-4 text-base sm:text-lg" : "mt-2 text-base"
        )}
      >
        {description}
      </p>
    )}
  </div>
);

export { SectionHeading };
