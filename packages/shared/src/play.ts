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

import { inherits, initialValues, MOTION_STYLE_KEYS } from "./initial";
import type { Animated } from "./initial";
import type {
  IconSpec,
  MotionTarget,
  MotionValue,
  SpecNode,
  StartCall,
  Step,
} from "./spec";
import { dashesOf, notchOf, variantOf } from "./states";
import type { IconState } from "./states";

export interface IconPlayer {
  /** Plays the hover: what `startAnimation` plays in the React icons. */
  start: () => Promise<void>;
  /** Plays the way back: what `stopAnimation` plays. */
  stop: () => Promise<void>;
  /**
   * Stops what is playing and the steps still to come, for a drawing being
   * removed (a repeating animation would otherwise run on forever).
   */
  cancel: () => void;
  /**
   * Moves an icon with states to `state`, dropping the steps still to come.
   * `still` goes straight to the state's rest pose, for reduced motion.
   */
  show: (state: IconState, still?: boolean) => void;
}

interface Bound extends Animated {
  element: Element;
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

/** Every node, and every animated one, with its element in the drawing. */
const bind = (spec: IconSpec, svg: Element) => {
  const nodes: { element: Element; id: string }[] = [];
  const bound: Bound[] = [];
  const walk = (node: SpecNode, element: Element, parent?: Bound) => {
    nodes.push({ element, id: node.id });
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
  return { bound, nodes };
};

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

const setNow = (element: Element, values: DOMKeyframesDefinition) => {
  animate(element, values, { duration: 0 });
};

/**
 * Each node's `initial` variant, and the Motion values its style holds
 * (`originX`...), set at once, as Motion does on mount. Returns the values
 * set, which are what each node first animates from.
 */
const applyInitial = (all: Bound[], variant: string) => {
  const origins = new Map<Element, Map<string, MotionValue>>();
  for (const item of all) {
    const styleValues = Object.entries(item.node.motion?.style ?? {}).filter(
      ([key]) => MOTION_STYLE_KEYS.has(key)
    );
    if (styleValues.length > 0) {
      setNow(
        item.element,
        Object.fromEntries(styleValues) as DOMKeyframesDefinition
      );
    }
    const values = initialValues(item, variant);
    if (values) {
      setNow(item.element, values as DOMKeyframesDefinition);
      origins.set(item.element, new Map(Object.entries(values)));
    }
  }
  return origins;
};

/**
 * A target's values, each starting from its origin the first time it plays.
 * Motion sets initial values on its next frame, so one played before that has
 * nothing to start from and would jump to its end.
 */
const fromOrigins = (
  target: MotionTarget,
  origins = new Map<string, MotionValue>()
): MotionTarget =>
  Object.fromEntries(
    Object.entries(target).map(([key, value]) => {
      const origin = origins.get(key);
      origins.delete(key);
      return [
        key,
        origin === undefined || Array.isArray(value) ? value : [origin, value],
      ];
    })
  );

/** A target's last keyframes: where its animation comes to rest. */
const restOf = (target: MotionTarget) =>
  Object.fromEntries(
    Object.entries(valuesOf(target).values).map(([key, value]) => [
      key,
      Array.isArray(value) ? value.at(-1) : value,
    ])
  ) as DOMKeyframesDefinition;

/**
 * A player for a drawing of `spec` (see render.ts), at its initial state; for
 * an icon that shows its mark, `spec` is the one `withMark` gives.
 */
export const createPlayer = (
  svg: Element,
  spec: IconSpec,
  initialState: IconState = "idle"
): IconPlayer => {
  const { bound: all, nodes } = bind(spec, svg);
  const origins = applyInitial(all, variantOf(initialState));
  const playing = new Set<AnimationPlaybackControls>();
  // Moves on when the steps still to come no longer apply.
  let program = 0;

  const play = (call: StartCall): AnimationPlaybackControls[] =>
    reached(all, call).flatMap((item) => {
      const target = targetFor(item, call);
      if (!target) {
        return [];
      }
      const { transition, transitionEnd, values } = valuesOf(
        fromOrigins(target, origins.get(item.element))
      );
      const options = (call.transition ??
        transition ??
        item.node.motion?.transition) as Options;
      const animation = animate(item.element, values, options);
      playing.add(animation);
      animation
        .then(() => playing.delete(animation))
        .catch(() => playing.delete(animation));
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
    const own = program;
    for (const step of steps) {
      if (own !== program) {
        return;
      }
      // A step's calls play together; the next waits for all of them.
      // oxlint-disable-next-line no-await-in-loop
      await Promise.all(step.flatMap(play));
    }
  };

  const cancel = () => {
    program += 1;
    for (const animation of playing) {
      animation.stop();
    }
    playing.clear();
  };

  // The notch and the dashes, which switch rather than animate.
  const dress = (state: IconState) => {
    const maskId = svg.querySelector("mask")?.id;
    for (const { element, id } of nodes) {
      const mask = notchOf(spec, id, state);
      if (mask && maskId) {
        element.setAttribute("mask", `url(#${maskId})`);
      } else if (spec.states?.notched?.includes(id)) {
        element.removeAttribute("mask");
      }
      if (spec.states?.dashes?.[id]) {
        (element as SVGElement).style.strokeDasharray =
          dashesOf(spec, id, state) ?? "";
      }
    }
  };

  const show = (state: IconState, still = false) => {
    const variant = variantOf(state);
    dress(state);
    if (!still) {
      program += 1;
      for (const controls of spec.controls) {
        play({ controls, label: variant });
      }
      return;
    }
    cancel();
    origins.clear();
    for (const { element, node } of all) {
      const target = node.motion?.variants?.[variant];
      if (target) {
        setNow(element, restOf(target));
      }
    }
  };

  return {
    cancel,
    show,
    start: () => run(spec.start),
    stop: () => run(spec.stop),
  };
};
