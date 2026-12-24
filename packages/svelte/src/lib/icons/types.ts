import type { HTMLAttributes } from "svelte/elements";

import type { IconTrigger } from "../icon-trigger.js";

export interface IconProps extends HTMLAttributes<HTMLDivElement> {
  color?: string;
  size?: number;
  strokeWidth?: number;
  animate?: boolean;
  mode?: "css" | "motion";
  /** What plays the icon by itself. */
  trigger?: IconTrigger;
}
