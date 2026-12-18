"use client";

// Generated from icons/arrow-turn-left-down.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowTurnLeftDownIconHandle = AnimatedIconHandle;

export const ArrowTurnLeftDownIcon = createIcon("ArrowTurnLeftDownIcon", {
  controls: ["c0"],
  name: "arrow-turn-left-down",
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
          y: [0, 2, 0],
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
          d: "m11.99 16.5-3.75 3.75m0 0L4.49 16.5m3.75 3.75V3.75h11.25",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
