/**
 * What the icons with states share: a check when done and a cross when
 * failed, drawn in on the icon's mark centre, a gap cut around them, and
 * dashes while waiting. The registry's standalone components carry the same
 * in packages/react/src/registry/icon-state.tsx.
 */
import type { IconSpec, MotionTarget, SpecNode } from "./spec";

/** What the thing an icon stands for is doing. */
export type IconState = "idle" | "waiting" | "working" | "failed" | "done";

/** The variant an icon's parts have for a state. */
export const variantOf = (state: IconState) =>
  state === "idle" ? "normal" : state;

/** The `<svg>`'s dashes while waiting. */
export const WAITING_DASHES = "1.5 3";

/** Its own controls: some icons play one target on every part of theirs. */
const MARK_CONTROLS = "mark";
/** Past any number an icon's own ids reach. */
const MASK_ID = ":id99:";

const HIDDEN: MotionTarget = {
  opacity: 0,
  pathLength: 0,
  transition: { duration: 0.15 },
};
const DRAWN: MotionTarget = {
  opacity: 1,
  pathLength: 1,
  transition: {
    opacity: { delay: 0.15, duration: 0.01 },
    pathLength: { delay: 0.15, duration: 0.35, ease: "easeOut" },
  },
};
const CLOSED: MotionTarget = { opacity: 0 };
const CUT: MotionTarget = { opacity: 1, transition: { duration: 0.15 } };

/** A part of the mark: `shown` in the states listed, `hidden` in the others. */
const markPart = (
  id: string,
  tag: string,
  attrs: Record<string, string>,
  [hidden, shown]: [MotionTarget, MotionTarget],
  states: IconState[]
): SpecNode => ({
  // Hidden without the player, so server markup shows no mark.
  attrs: { ...attrs, opacity: "0" },
  id,
  motion: {
    controls: MARK_CONTROLS,
    initial: "normal",
    variants: Object.fromEntries(
      (["idle", "waiting", "working", "failed", "done"] as const).map(
        (state) => [variantOf(state), states.includes(state) ? shown : hidden]
      )
    ),
  },
  tag,
});

/** The spec with its mark's nodes after the drawing; itself without states. */
export const withMark = (spec: IconSpec): IconSpec => {
  if (!spec.states) {
    return spec;
  }
  const {
    mark: [cx, cy],
    notched,
  } = spec.states;
  const notch: SpecNode = {
    attrs: {
      height: "48",
      id: MASK_ID,
      maskUnits: "userSpaceOnUse",
      width: "48",
      x: "-12",
      y: "-12",
    },
    children: [
      {
        attrs: { d: "M-12-12h48v48h-48z", fill: "white", stroke: "none" },
        id: "notch-rest",
        tag: "path",
      },
      markPart(
        "notch",
        "circle",
        {
          cx: String(cx),
          cy: String(cy),
          fill: "black",
          r: "5.25",
          stroke: "none",
        },
        [CLOSED, CUT],
        ["failed", "done"]
      ),
    ],
    id: "notch-mask",
    tag: "mask",
  };
  return {
    ...spec,
    controls: [...spec.controls, MARK_CONTROLS],
    svg: {
      ...spec.svg,
      children: [
        ...(spec.svg.children ?? []),
        ...(notched ? [notch] : []),
        markPart(
          "check",
          "path",
          { d: `M${cx - 3} ${cy + 0.375}l2.25 2.25 3.75-5.25` },
          [HIDDEN, DRAWN],
          ["done"]
        ),
        markPart(
          "cross",
          "path",
          { d: `M${cx - 2.25} ${cy - 2.25}l4.5 4.5m0-4.5-4.5 4.5` },
          [HIDDEN, DRAWN],
          ["failed"]
        ),
      ],
    },
  };
};

/** The `mask` a node has in a state. */
export const notchOf = (spec: IconSpec, id: string, state: IconState) =>
  (state === "failed" || state === "done") && spec.states?.notched?.includes(id)
    ? `url(#${MASK_ID})`
    : undefined;

/** The dashes a node has of its own in a state. */
export const dashesOf = (spec: IconSpec, id: string, state: IconState) =>
  state === "waiting" ? spec.states?.dashes?.[id] : undefined;
