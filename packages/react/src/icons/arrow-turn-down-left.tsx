"use client";

// Generated from icons/arrow-turn-down-left.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowTurnDownLeftIconHandle = AnimatedIconHandle;

export const ArrowTurnDownLeftIcon = createIcon("ArrowTurnDownLeftIcon", {
  controls: ["c0"],
  name: "arrow-turn-down-left",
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
          x: [0, -2, 0],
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
          d: "m7.49 12-3.75 3.75m0 0 3.75 3.75m-3.75-3.75h16.5V4.499",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
