import type { HTMLAttributes } from "react";

// The icons' public types, kept apart from create-icon.tsx so their
// declarations never refer to the unpublished @heroicons-animated/shared.

export interface AnimatedIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

export interface AnimatedIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
}
