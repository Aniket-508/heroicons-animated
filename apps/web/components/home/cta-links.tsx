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
  trailing = false,
  className,
  external = false,
}: {
  href: string;
  /** A catalog icon name. */
  icon: string;
  children: ReactNode;
  variant?: "default" | "outline" | "ghost";
  /** The icon after the label, as an arrow is. */
  trailing?: boolean;
  className?: string;
  external?: boolean;
}) => {
  const { hovered, handlers } = useHovered();
  const glyph = (
    <HoverIcon className="size-4 shrink-0" name={icon} playing={hovered} />
  );

  return (
    <a
      className={cn(
        buttonVariants({ size: "lg", variant }),
        "px-4",
        trailing ? "pr-3.5" : "pl-3.5",
        className
      )}
      href={href}
      {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
      {...handlers}
    >
      {!trailing && glyph}
      {children}
      {trailing && glyph}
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
}) => {
  const { hovered, handlers } = useHovered();

  return (
    <a
      className={cn(
        buttonVariants({ size: "lg" }),
        "gap-2 pr-1 pl-3.5",
        className
      )}
      href={href}
      {...handlers}
    >
      <HoverIcon
        className="size-4 shrink-0"
        name="sparkles"
        playing={hovered}
      />
      Get Pro
      <span className="bg-primary-foreground/20 flex h-7 items-center rounded-md px-2 font-mono text-xs tabular-nums">
        ${PRICING.PERSONAL}
      </span>
    </a>
  );
};

export { GetProLink, IconLink, useHovered };
