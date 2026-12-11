// The icons are written as Framer Motion variants, shared with the React
// package; solid-motionone animates with Motion One. These helpers turn a named
// variant into Motion One's `animate` values and `transition` options.
//
// What maps how:
// - `originX`/`originY` become a fill-box `transformOrigin` (Framer's SVG default
//   is the element's centre, so transforms get that too when no origin is set).
// - `pathLength`/`pathOffset` become `strokeDasharray`/`strokeDashoffset`; the
//   element needs `pathLength="1"`, as Framer sets it.
// - `d` becomes the CSS `d: path(...)` property.
// - `ease` names become CSS easings, `times` becomes `offset`, `repeatType:
//   "reverse"` becomes `direction: "alternate"`. Springs have no Motion One
//   equivalent here and play as an ease-out over their duration.

import type { Options } from "solid-motionone";

type Value = string | number;
type Keyframes = Value | Value[];
type Target = Record<string, unknown> & { transition?: FramerTransition };
/** Variants as the icons declare them; `custom` is whatever the icon passes. */
type Variants<C> = Record<string, object | ((custom: C) => object)>;

interface FramerTransition {
  duration?: number;
  delay?: number;
  ease?: string | number[] | string[];
  times?: number[];
  repeat?: number;
  repeatType?: "loop" | "reverse" | "mirror";
  type?: string;
  [key: string]: unknown;
}

interface MotionOneOptions {
  duration?: number;
  delay?: number;
  easing?: string | number[] | string[];
  offset?: number[];
  repeat?: number;
  direction?: "normal" | "alternate";
}

/** How long a spring plays, when it gives no duration. */
const SPRING_DURATION = 0.5;

const TRANSFORMS = new Set([
  "x",
  "y",
  "rotate",
  "scale",
  "scaleX",
  "scaleY",
  "translateX",
  "translateY",
  "skewX",
  "skewY",
]);

const variantOf = <C>(variants: Variants<C>, name: string, custom?: C) => {
  const variant = variants[name];
  return (typeof variant === "function" ? variant(custom as C) : variant) as
    | Target
    | undefined;
};

const kebab = (name: string) =>
  name.replaceAll(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`);

const toEasing = (ease: FramerTransition["ease"]) => {
  if (typeof ease === "string") {
    return kebab(ease);
  }
  if (Array.isArray(ease) && typeof ease[0] === "string") {
    return (ease as string[]).map(kebab);
  }
  return ease as number[] | undefined;
};

const mapEach = (value: unknown, map: (one: Value) => Value): Keyframes =>
  Array.isArray(value) ? (value as Value[]).map(map) : map(value as Value);

/** A Framer origin (0 to 1, centre by default) as a CSS percentage. */
const percent = (origin: unknown) => `${Number(origin ?? 0.5) * 100}%`;

/** One variant's values, as Motion One animates them. */
const resolveValues = <C>(
  variants: Variants<C>,
  name: string,
  custom?: C
): Options["animate"] => {
  const target = variantOf(variants, name, custom);
  if (!target) {
    return {};
  }
  const values: Record<string, Keyframes> = {};
  let originX: unknown;
  let originY: unknown;
  let transforms = false;
  for (const [key, value] of Object.entries(target)) {
    if (key === "transition") {
      continue;
    }
    if (key === "originX") {
      originX = value;
    } else if (key === "originY") {
      originY = value;
    } else if (key === "pathLength") {
      values.strokeDasharray = mapEach(value, (length) => `${length} 1`);
    } else if (key === "pathOffset") {
      values.strokeDashoffset = mapEach(value, (offset) => -Number(offset));
    } else if (key === "d") {
      values.d = mapEach(value, (path) => `path("${path}")`);
    } else {
      transforms ||= TRANSFORMS.has(key);
      values[key] = value as Keyframes;
    }
  }
  if (transforms || originX !== undefined || originY !== undefined) {
    values.transformOrigin = `${percent(originX)} ${percent(originY)}`;
    values.transformBox = "fill-box";
  }
  return values as Options["animate"];
};

const toOptions = (transition: FramerTransition): MotionOneOptions => {
  const options: MotionOneOptions = {};
  const spring = transition.type === "spring";
  const duration =
    transition.duration ?? (spring ? SPRING_DURATION : undefined);
  if (duration !== undefined) {
    options.duration = duration;
  }
  if (transition.delay !== undefined) {
    options.delay = transition.delay;
  }
  const easing = spring ? "ease-out" : toEasing(transition.ease);
  if (easing !== undefined) {
    options.easing = easing;
  }
  if (transition.times) {
    options.offset = transition.times;
  }
  if (transition.repeat !== undefined) {
    options.repeat = transition.repeat;
  }
  if (
    transition.repeatType === "reverse" ||
    transition.repeatType === "mirror"
  ) {
    options.direction = "alternate";
  }
  return options;
};

const isTransition = (value: unknown): value is FramerTransition =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * One variant's transition, as Motion One options: its own, else `fallback`.
 * Per-value transitions (`{ opacity: {...} }`) keep their keys, renamed like
 * the values they time.
 */
const resolveTransition = <C>(
  variants: Variants<C>,
  name: string,
  custom?: C,
  fallback?: object
): Options["transition"] => {
  const transition =
    variantOf(variants, name, custom)?.transition ??
    (fallback as FramerTransition | undefined);
  if (!transition) {
    return {};
  }
  const options: Record<string, unknown> = { ...toOptions(transition) };
  for (const [key, value] of Object.entries(transition)) {
    if (!(isTransition(value) && key !== "ease")) {
      continue;
    }
    const valueOptions = toOptions({ ...transition, ...value });
    if (key === "pathLength") {
      options.strokeDasharray = valueOptions;
    } else if (key === "pathOffset") {
      options.strokeDashoffset = valueOptions;
    } else {
      options[key] = valueOptions;
    }
  }
  return options as Options["transition"];
};

export { resolveTransition, resolveValues };
