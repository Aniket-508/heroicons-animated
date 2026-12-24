/** What an icon shows before anything plays, and whether its drawing does. */
import type { IconSpec, MotionTarget, MotionValue, SpecNode } from "./spec";

/**
 * Style keys Motion reads as its own values rather than CSS; the player sets
 * them (see play.ts), so markup leaves them out.
 */
export const MOTION_STYLE_KEYS = new Set(["originX", "originY", "originZ"]);

export interface Animated {
  node: SpecNode;
  /** The nearest animated ancestor, for variant inheritance. */
  parent?: Animated;
}

/**
 * Whether a node takes its parent's variant labels: it has variants, and no
 * controls or label of its own (Motion's `isControllingVariants`: a node with
 * its own `initial` label controls its variants and inherits nothing).
 */
export const inherits = (item: Animated) =>
  item.node.motion?.controls === undefined &&
  item.node.motion?.variants !== undefined &&
  typeof item.node.motion.initial !== "string" &&
  typeof item.node.motion.animate !== "string" &&
  item.parent !== undefined;

/**
 * What a node's `initial` sets: its own or, inheriting, its parent's label,
 * each value's first keyframe, then its `transitionEnd`. An icon that first
 * shows a state starts from that state's variant in place of `normal`.
 */
export const initialValues = (
  item: Animated,
  variant = "normal"
): Record<string, MotionValue> | undefined => {
  const own = item.node.motion?.initial;
  const initial =
    own ?? (inherits(item) ? item.parent?.node.motion?.initial : undefined);
  if (initial === undefined || initial === false || initial === null) {
    return undefined;
  }
  const target =
    typeof initial === "string"
      ? item.node.motion?.variants?.[initial === "normal" ? variant : initial]
      : (initial as MotionTarget);
  if (!target) {
    return undefined;
  }
  const { transition: _, transitionEnd, ...values } = target;
  return {
    ...Object.fromEntries(
      Object.entries(values).map(([key, value]) => [
        key,
        Array.isArray(value) ? (value[0] ?? null) : value,
      ])
    ),
    ...(transitionEnd as MotionTarget | undefined),
  };
};

/** Transform values that leave an element where it's drawn. */
export const TRANSFORM_REST: Record<string, number> = {
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  rotateZ: 0,
  scale: 1,
  scaleX: 1,
  scaleY: 1,
  skew: 0,
  skewX: 0,
  skewY: 0,
  translateX: 0,
  translateY: 0,
  translateZ: 0,
  x: 0,
  y: 0,
  z: 0,
};

/** Values that look as no value does, on an element without the attribute. */
const STYLE_REST: Record<string, number> = {
  opacity: 1,
  // The whole path drawn.
  pathLength: 1,
  pathOffset: 0,
};

/** Whether Motion setting `key` to `value` on a node leaves it looking as drawn. */
const looksDrawn = (node: SpecNode, key: string, value: MotionValue) => {
  if (Object.hasOwn(TRANSFORM_REST, key)) {
    return value === TRANSFORM_REST[key];
  }
  // A transform origin moves nothing while every transform rests.
  if (MOTION_STYLE_KEYS.has(key)) {
    return true;
  }
  const attr =
    node.attrs[
      key.replaceAll(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`)
    ] ?? node.attrs[key];
  if (attr !== undefined) {
    return String(value) === attr;
  }
  return STYLE_REST[key] === value;
};

/**
 * Whether a drawing of `spec` already looks as its player's initial state
 * leaves it: every initial value rests (no offset, full scale and opacity, the
 * whole path) or is the node's own attribute. Its player can then wait until
 * it's first played, and drawing the icon costs no Motion work.
 */
export const drawnAsInitial = (spec: IconSpec) => {
  const walk = (node: SpecNode, parent?: Animated): boolean => {
    let owner = parent;
    if (node.motion) {
      owner = { node, parent };
      const values = initialValues(owner) ?? {};
      // Hidden in the drawing too, so nothing else about it shows.
      const hidden = values.opacity === 0 && node.attrs.opacity === "0";
      if (
        !hidden &&
        !Object.entries(values).every(([key, value]) =>
          looksDrawn(node, key, value)
        )
      ) {
        return false;
      }
    }
    return (node.children ?? []).every((child) => walk(child, owner));
  };
  return walk(spec.svg);
};
