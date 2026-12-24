import type { IconState, IconStateDrawings } from "./icon-state";

/** What plays an icon by itself. Without a script, there is no click. */
export type IconTrigger = "hover" | "mount" | "none";

export interface IconProps {
  color?: string;
  size?: number | string;
  strokeWidth?: number | string;
  class?: string;
  title?: string;
  trigger?: IconTrigger;
  /** What the icon shows; only the icons with states have more than idle. */
  state?: IconState;
  [key: string]: any;
}

export type IconNode = [tag: string, attrs: Record<string, any>];

export interface IconData {
  name: string;
  node: IconNode[];
  animation: string;
  /** Its drawing in each state, for an icon that has them. */
  states?: IconStateDrawings;
}
