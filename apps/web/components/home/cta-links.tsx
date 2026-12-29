import { useState } from "react";
import type { ReactNode } from "react";

import { HoverIcon } from "@/components/hover-icon";
import { buttonVariants } from "@/components/ui/button";
import { PRICING } from "@/constants";
import { cn } from "@/lib/utils";

/** Hover and focus on a control, to play the animated icon inside it. */
const useHovered = () => {
  const [hovered, setHovered] = useState(false);
  return {
    hovered,
    handlers: {
      onBlur: () => setHovered(false),
      onFocus: () => setHovered(true),
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
    },
  };
};

/** A link styled as a button, its animated icon playing while it is pointed at. */
const IconLink = ({
  href,
  icon,
  children,
  variant = "default",
  className,
  external = false,
}: {
  href: string;
  /** A catalog icon name, when the icon says something the label does not. */
  icon?: string;
  children: ReactNode;
  variant?: "default" | "outline" | "ghost";
  className?: string;
  external?: boolean;
}) => {
  const { hovered, handlers } = useHovered();

  return (
    <a
      className={cn(
        buttonVariants({ size: "lg", variant }),
        icon && "pl-3.5",
        "text-base",
        className
      )}
      href={href}
      {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
      {...handlers}
    >
      {icon && (
        <HoverIcon className="size-4 shrink-0" name={icon} playing={hovered} />
      )}
      {children}
    </a>
  );
};

/** The primary call to action: Pro, with its one price beside it. */
const GetProLink = ({
  href = "/pricing",
  className,
}: {
  href?: string;
  className?: string;
}) => (
  <a
    className={cn(
      buttonVariants({ size: "lg" }),
      "gap-2 pr-1.5 text-base",
      className
    )}
    href={href}
  >
    Get Pro
    <span className="bg-primary-foreground/15 flex h-7 items-center rounded-full px-2.5 font-mono text-sm tabular-nums">
      ${PRICING.PERSONAL}
    </span>
  </a>
);

export { GetProLink, IconLink, useHovered };
