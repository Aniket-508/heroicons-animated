/**
 * The icon motion spec: one JSON file per icon (`icons/<name>.json`) holding
 * its drawing and its animation, with nothing framework-specific in it. Every
 * package can be generated from it and animate exactly as the React icons do.
 *
 * It describes the same things the React components hand to Motion, already
 * resolved: each animated element's variants (a variant written as a function
 * of `custom` is evaluated for that element), and the hover program, the
 * `start` calls `startAnimation` and `stopAnimation` make, grouped into steps
 * where a step begins once the previous one has finished (an `await`).
 *
 * Values are Motion's own: targets and transitions use Motion's value names
 * (`x`, `rotate`, `pathLength`, `x1`, `d`, ...) and transition options
 * (`type: "spring"`, `times`, `repeat`, ...). JSON has no `Infinity`, so a
 * `repeat: Infinity` is written as the string "Infinity". An id the drawing
 * needs unique per instance (a clip path's) is written `:id0:`, `:id1:`...,
 * for each renderer to fill in.
 */

/** A Motion target or transition: values, keyframe lists, nested options. */
export type MotionValue =
  | string
  | number
  | boolean
  | null
  | MotionValue[]
  // A record type can't refer to itself here; an index signature can.
  // oxlint-disable-next-line typescript/consistent-indexed-object-style
  | { [key: string]: MotionValue };

export type MotionTarget = Record<string, MotionValue>;

/** What a motion element receives besides its SVG attributes. */
export interface NodeMotion {
  /** The controls (see `IconSpec.controls`) its `animate` is bound to. */
  controls?: string;
  /** An `animate` that isn't a controls object: a label or a target. */
  animate?: MotionValue;
  initial?: MotionValue;
  /** Label to target, functions of `custom` already evaluated. */
  variants?: Record<string, MotionTarget>;
  transition?: MotionTarget;
  /** Inline style (Motion reads `transformOrigin` and the like from it). */
  style?: MotionTarget;
}

export interface SpecNode {
  /** Stable within the icon: `n0`, `n1`, ... in document order. */
  id: string;
  tag: string;
  /** SVG attribute names as written in markup (`stroke-width`, `viewBox`). */
  attrs: Record<string, string>;
  motion?: NodeMotion;
  children?: SpecNode[];
}

/**
 * One `start` call: a variant label, one target for all, or one per node,
 * with the call's own transition when it passes one (`start(label, { delay })`).
 */
export type StartCall = { controls: string; transition?: MotionTarget } & (
  | { label: string }
  | { target: MotionTarget }
  | { targets: Record<string, MotionTarget> }
);

/** Calls made together; the next step starts when they have all finished. */
export type Step = StartCall[];

/**
 * What an icon with states needs beside its drawing. The nodes bound to its
 * controls have a variant per state (`waiting`, `working`, `failed`, `done`;
 * `normal` is idle), each setting the same values, and a loop's last keyframe
 * is its rest pose. See states.ts for what every such icon shares.
 */
export interface IconStates {
  /** The centre of the check and cross, on the 24 grid. */
  mark: [number, number];
  /** Nodes a gap around the mark is cut from, while it shows. */
  notched?: string[];
  /**
   * The waiting outline's dashes for nodes that animate `pathLength`: Motion
   * draws those with dashes in fractions of the path's length.
   */
  dashes?: Record<string, string>;
}

export interface IconSpec {
  name: string;
  /** Width and height the component renders at unless told otherwise. */
  size: number;
  /** The `<svg>` itself, its children the drawing. */
  svg: SpecNode;
  /** The animation controls the icon creates, in order. */
  controls: string[];
  /** What hovering (or `startAnimation`) plays. */
  start: Step[];
  /** What leaving (or `stopAnimation`) plays. */
  stop: Step[];
  states?: IconStates;
}
