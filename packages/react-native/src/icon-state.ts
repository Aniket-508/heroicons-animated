/** What the thing an icon stands for is doing. */
export type IconState = "idle" | "waiting" | "working" | "failed" | "done";

/**
 * Keyframes for any of the channels, all on the same `times` (evenly spaced
 * without). The last keyframe is the rest pose, which reduced motion shows.
 */
export interface IconStateMotion {
  /** Degrees. */
  rotate?: number[];
  /** Units of the 24 grid. */
  x?: number[];
  y?: number[];
  scaleX?: number[];
  scaleY?: number[];
  opacity?: number[];
  /** How much of the stroke is drawn, 0 to 1. */
  draw?: number[];
  times?: number[];
  /** Seconds. */
  duration: number;
  delay?: number;
  loop?: boolean;
  ease?: "linear" | "easeInOut" | "easeOut";
}

export interface IconStatePart {
  d: string;
  dashed?: boolean;
  notched?: boolean;
  origin?: number[];
  motion?: IconStateMotion;
  length?: number;
}

export interface IconStateDrawing {
  parts: IconStatePart[];
  motion?: IconStateMotion;
  notch?: { cx: number; cy: number; r: number };
}

/** An icon's drawing in each state but idle. */
export type IconStateDrawings = Record<
  Exclude<IconState, "idle">,
  IconStateDrawing
>;
