// SVG elements that animate with Motion's `animate`, for Solid 2. Each takes the
// values to animate to (`animate`) and how (`transition`), both as Framer
// Motion writes them, which is how the icons are shared with the React
// package: keyframe arrays, `times`, an `ease` per segment, springs, repeats,
// per-value transitions, `pathLength` and SVG attributes all play as written.
//
// Like Framer Motion's `animate` prop, the first values are applied at once
// (the icon renders at rest), and every later change animates from where the
// element is. A `transform-origin` in the element's `style` becomes Motion's
// origin, which Motion would otherwise set to the element's centre.
import { dynamic } from "@solidjs/web";
import type { JSX } from "@solidjs/web";
import { animate } from "motion";
import type {
  AnimationOptions,
  AnimationPlaybackControls,
  DOMKeyframesDefinition,
} from "motion";
import { createEffect, omit } from "solid-js";
import type { Component } from "solid-js";

type Values = Record<string, unknown>;

interface MotionProps {
  /** The values to animate to, as a Framer Motion target. */
  animate?: Values;
  /** How to animate there, as a Framer Motion transition. */
  transition?: Values;
  /** The SVG attribute, which Solid's types leave out. */
  pathLength?: number | string;
}

type MotionTagName =
  | "circle"
  | "ellipse"
  | "g"
  | "line"
  | "path"
  | "polygon"
  | "polyline"
  | "rect"
  | "svg";

/** A value's last keyframe: where the element rests. */
const restOf = (values: Values) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [
      key,
      Array.isArray(value) ? value.at(-1) : value,
    ])
  );

const ORIGIN_WORDS: Record<string, string> = {
  bottom: "100%",
  center: "50%",
  left: "0%",
  right: "100%",
  top: "0%",
};

const ORIGIN_SPLIT = /\s+/u;

/** The origin a `style` sets, as Motion's `originX` and `originY`. */
const originOf = (style: unknown): Values => {
  const origin =
    typeof style === "object" && style !== null
      ? (style as Record<string, unknown>)["transform-origin"]
      : undefined;
  if (typeof origin !== "string") {
    return {};
  }
  const [x = "center", y = x] = origin.trim().split(ORIGIN_SPLIT);
  return { originX: ORIGIN_WORDS[x] ?? x, originY: ORIGIN_WORDS[y] ?? y };
};

/** What MotionTag reads; the rest goes on the element as it is. */
type MotionTagProps = MotionProps & { style?: unknown; tag: MotionTagName };

/** One SVG element, `tag`, that animates with Motion. */
const MotionTag = (props: MotionTagProps) => {
  const Tag = dynamic(() => props.tag) as Component<Record<string, unknown>>;
  const rest = omit(props, "animate", "transition", "tag");
  let element: SVGElement | undefined;
  let controls: AnimationPlaybackControls | undefined;
  let placed = false;

  createEffect(
    () => ({
      target: { ...originOf(props.style), ...props.animate },
      transition: props.transition ?? {},
    }),
    ({ target, transition }) => {
      if (!element) {
        return;
      }
      controls?.stop();
      controls = placed
        ? animate(
            element,
            target as DOMKeyframesDefinition,
            transition as AnimationOptions
          )
        : animate(element, restOf(target) as DOMKeyframesDefinition, {
            duration: 0,
          });
      placed = true;
    }
  );

  return (
    <Tag
      {...rest}
      ref={(node: SVGElement) => {
        element = node;
      }}
    />
  );
};

type MotionElement<Tag extends MotionTagName> = Component<
  JSX.IntrinsicElements[Tag] & MotionProps
>;

const motionElement =
  <Tag extends MotionTagName>(tag: Tag): MotionElement<Tag> =>
  (props) => <MotionTag {...(props as MotionProps)} tag={tag} />;

/** `Motion.svg`, `Motion.path` and the other SVG elements the icons animate. */
const Motion: { [Tag in MotionTagName]: MotionElement<Tag> } = {
  circle: motionElement("circle"),
  ellipse: motionElement("ellipse"),
  g: motionElement("g"),
  line: motionElement("line"),
  path: motionElement("path"),
  polygon: motionElement("polygon"),
  polyline: motionElement("polyline"),
  rect: motionElement("rect"),
  svg: motionElement("svg"),
};

export { Motion };
