"use client";

// Generated from icons/arrow-turn-right-up.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowTurnRightUpIconHandle = AnimatedIconHandle;

export const ArrowTurnRightUpIcon = createIcon("ArrowTurnRightUpIcon", {
  controls: ["c0"],
  name: "arrow-turn-right-up",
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
          scaleY: 1,
          y: 0,
          opacity: 1,
        },
        animate: {
          scaleY: [1, 1.15, 1],
          y: [0, -2, 0],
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
          d: "m11.99 7.5 3.75-3.75m0 0 3.75 3.75m-3.75-3.75v16.499H4.49",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
