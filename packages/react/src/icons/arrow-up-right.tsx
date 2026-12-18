"use client";

// Generated from icons/arrow-up-right.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowUpRightIconHandle = AnimatedIconHandle;

export const ArrowUpRightIcon = createIcon("ArrowUpRightIcon", {
  controls: ["c0"],
  name: "arrow-up-right",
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
    children: [
      {
        attrs: {
          d: "m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              translateX: 0,
              translateY: 0,
            },
            animate: {
              scale: [1, 0.85, 1],
              translateX: [0, -4, 0],
              translateY: [0, 4, 0],
              originX: 1,
              originY: 0,
              transition: {
                duration: 0.5,
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
