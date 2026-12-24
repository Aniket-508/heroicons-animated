import type { IconState } from "@heroicons-animated/catalog";
import type { HTMLAttributes, Ref } from "react";

export interface AnimatedIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

export interface AnimatedIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  ref?: Ref<AnimatedIconHandle>;
  /** Only for the icons in the catalog's `STATE_ICONS`. */
  state?: IconState;
}
