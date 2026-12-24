"use client";

// Generated from icons/arrow-down-right.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowDownRightIconHandle = AnimatedIconHandle;

export const ArrowDownRightIcon = createIcon("ArrowDownRightIcon", {
  controls: ["c0"],
  name: "arrow-down-right",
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
          d: "m4.5 4.5 15 15m0 0V8.25m0 11.25H8.25",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              translateX: 0,
              translateY: 0,
            },
            animate: {
              translateX: [0, -3, 0],
              translateY: [0, -3, 0],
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
