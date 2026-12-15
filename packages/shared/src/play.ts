/**
 * Plays an icon's spec on a drawing of it with Motion's DOM `animate()`,
 * doing what Motion does for the React components: a `start` call animates
 * every node bound to its controls to its target (a variant label, passed on
 * to the descendants that inherit variants), each with the call's
 * transition, else the target's own, else the node's; steps run in turn.
 * Only Motion's public API is used, so any Motion 11 or 12 plays it.
 */
import { animate } from "motion";
import type { AnimationPlaybackControls, DOMKeyframesDefinition } from "motion";

import { MOTION_STYLE_KEYS } from "./render";
import type { IconSpec, MotionTarget, SpecNode, StartCall, Step } from "./spec";

export interface IconPlayer {
  /** Plays the hover: what `startAnimation` plays in the React icons. */
  start: () => Promise<void>;
  /** Plays the way back: what `stopAnimation` plays. */
  stop: () => Promise<void>;
}

interface Bound {
  node: SpecNode;
  element: Element;
  /** The nearest animated ancestor, for variant inheritance. */
  parent?: Bound;
}

type Options = Parameters<typeof animate>[2];

const valuesOf = (target: MotionTarget) => {
  const { transition, transitionEnd, ...values } = target;
  return {
    transition,
    transitionEnd,
    values: values as unknown as DOMKeyframesDefinition,
  };
};

/** Every animated node with its element, walking spec and drawing together. */
const bind = (spec: IconSpec, svg: Element) => {
  const bound: Bound[] = [];
  const walk = (node: SpecNode, element: Element, parent?: Bound) => {
    let owner = parent;
    if (node.motion) {
      owner = { element, node, parent };
      bound.push(owner);
    }
    for (const [index, child] of (node.children ?? []).entries()) {
      const childElement = element.children[index];
      if (childElement) {
        walk(child, childElement, owner);
      }
    }
  };
  walk(spec.svg, svg);
  return bound;
};

/**
 * Whether a node takes its parent's variant labels: it has variants, and no
 * controls or label of its own (Motion's `isControllingVariants`: a node with
 * its own `initial` label controls its variants and inherits nothing).
 */
const inherits = (item: Bound) =>
  item.node.motion?.controls === undefined &&
  item.node.motion?.variants !== undefined &&
  typeof item.node.motion.initial !== "string" &&
  typeof item.node.motion.animate !== "string" &&
  item.parent !== undefined;

/** The nodes a call reaches: its controls' nodes and, for a label, their heirs. */
const reached = (all: Bound[], call: StartCall) => {
  const reach = new Set(
    all.filter((item) => item.node.motion?.controls === call.controls)
  );
  if ("label" in call) {
    for (const item of all) {
      if (inherits(item) && item.parent && reach.has(item.parent)) {
        reach.add(item);
      }
    }
  }
  return [...reach];
};

const targetFor = (item: Bound, call: StartCall): MotionTarget | undefined => {
  if ("label" in call) {
    return item.node.motion?.variants?.[call.label];
  }
  if ("target" in call) {
    return call.target;
  }
  return call.targets[item.node.id];
};

/**
 * Each node's `initial` variant, and the Motion values its style holds
 * (`originX`...), set at once, as Motion does on mount.
 */
const applyInitial = (all: Bound[]) => {
  for (const item of all) {
    const styleValues = Object.entries(item.node.motion?.style ?? {}).filter(
      ([key]) => MOTION_STYLE_KEYS.has(key)
    );
    if (styleValues.length > 0) {
      animate(
        item.element,
        Object.fromEntries(styleValues) as DOMKeyframesDefinition,
        { duration: 0 }
      );
    }
    const own = item.node.motion?.initial;
    const initial =
      own ?? (inherits(item) ? item.parent?.node.motion?.initial : undefined);
    if (initial === undefined || initial === false || initial === null) {
      continue;
    }
    const target =
      typeof initial === "string"
        ? item.node.motion?.variants?.[initial]
        : (initial as MotionTarget);
    if (!target) {
      continue;
    }
    const { transitionEnd, values } = valuesOf(target);
    const first = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [
        key,
        Array.isArray(value) ? value[0] : value,
      ])
    );
    animate(
      item.element,
      { ...first, ...(transitionEnd as object) } as DOMKeyframesDefinition,
      { duration: 0 }
    );
  }
};

/** A player for a drawing of `spec` (see render.ts), at its initial state. */
export const createPlayer = (svg: Element, spec: IconSpec): IconPlayer => {
  const all = bind(spec, svg);
  applyInitial(all);

  const play = (call: StartCall): AnimationPlaybackControls[] =>
    reached(all, call).flatMap((item) => {
      const target = targetFor(item, call);
      if (!target) {
        return [];
      }
      const { transition, transitionEnd, values } = valuesOf(target);
      const options = (call.transition ??
        transition ??
        item.node.motion?.transition) as Options;
      const animation = animate(item.element, values, options);
      if (transitionEnd) {
        animation
          .then(() =>
            animate(
              item.element,
              valuesOf(transitionEnd as MotionTarget).values,
              { duration: 0 }
            )
          )
          .catch(() => null);
      }
      return [animation];
    });

  const run = async (steps: Step[]) => {
    for (const step of steps) {
      // A step's calls play together; the next waits for all of them.
      // oxlint-disable-next-line no-await-in-loop
      await Promise.all(step.flatMap(play));
    }
  };

  return { start: () => run(spec.start), stop: () => run(spec.stop) };
};
