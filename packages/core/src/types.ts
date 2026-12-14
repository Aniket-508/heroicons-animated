export type SVGAttributes = Record<string, string | number>;

export type IconNode = [tag: string, attrs: SVGAttributes][];

export interface IconAnimation {
  prop: string;
  keyframes: (number | string)[];
  duration: number;
}

export interface IconProps {
  color?: string;
  size?: string | number;
  strokeWidth?: string | number;
  class?: string;
  [key: string]: unknown;
}
