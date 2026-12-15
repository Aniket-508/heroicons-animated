"use client";

// Generated from icons/arrow-turn-down-right.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowTurnDownRightIconHandle = AnimatedIconHandle;

export const ArrowTurnDownRightIcon = createIcon("ArrowTurnDownRightIcon", {
  controls: ["c0"],
  name: "arrow-turn-down-right",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        label: "animate",
      },
    ],
  ],
  stop: [
    [
      {
        controls: "c0",
        label: "normal",
      },
    ],
  ],
  svg: {
    attrs: {
      fill: "none",
      stroke: "currentColor",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-width": "1.5",
      viewBox: "0 0 24 24",
      xmlns: "http://www.w3.org/2000/svg",
    },
    id: "n0",
    tag: "svg",
    motion: {
      controls: "c0",
      initial: "normal",
      variants: {
        normal: {
          scaleX: 1,
          x: 0,
          opacity: 1,
        },
        animate: {
          scaleX: [1, 1.15, 1],
          x: [0, 2, 0],
          transition: {
            duration: 0.45,
            ease: "easeInOut",
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "m16.49 12 3.75 3.75m0 0-3.75 3.75m3.75-3.75H3.74V4.499",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
