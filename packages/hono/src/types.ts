import type { DOMAttributes, FC, PropsWithChildren } from "hono/jsx";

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
}

export interface HeroiconProps extends PropsWithChildren<
  Partial<Omit<DOMAttributes, "size">>
> {
  color?: string;
  size?: string | number;
  width?: string | number;
  height?: string | number;
  strokeWidth?: string | number;
  class?: string | Promise<string>;
  className?: string | Promise<string>;
}

export type Heroicon = FC<HeroiconProps>;
