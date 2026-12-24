import type { DOMAttributes, FC, PropsWithChildren } from "hono/jsx";

import type { IconState, IconStateDrawings } from "./icon-state";
import type { IconTrigger } from "./icon-trigger";

export type HeroiconNode = [tag: string, attrs: Record<string, string>][];

export interface HeroiconAnimation {
  prop: string;
  keyframes: (number | string)[];
  duration: number;
}

export interface HeroiconData {
  name: string;
  node: HeroiconNode;
  animation: HeroiconAnimation;
  /** Its drawing in each state, for an icon that has them. */
  states?: IconStateDrawings;
}

export interface HeroiconProps extends PropsWithChildren<
  Partial<Omit<DOMAttributes, "size">>
> {
  color?: string;
  size?: string | number;
  width?: string | number;
  height?: string | number;
  strokeWidth?: string | number;
  /** What plays the icon by itself. `click` needs `attachAnimations()`. */
  trigger?: IconTrigger;
  /** What the icon shows; only the icons with states have more than idle. */
  state?: IconState;
  class?: string | Promise<string>;
  className?: string | Promise<string>;
}

export type Heroicon = FC<HeroiconProps>;
