import type { HTMLAttributes } from "react";

import type { IconTrigger } from "@/hooks/use-icon-trigger";

// The icons' public types, kept apart from create-icon.tsx so their
// declarations never refer to the unpublished @heroicons-animated/shared.

/** What the thing an icon stands for is doing. */
export type IconState = "idle" | "waiting" | "working" | "failed" | "done";

export interface AnimatedIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

export interface AnimatedIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

/** The props of an icon with states. */
export interface StatefulIconProps extends AnimatedIconProps {
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
}
