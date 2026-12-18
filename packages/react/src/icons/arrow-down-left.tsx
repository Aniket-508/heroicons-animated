"use client";

// Generated from icons/arrow-down-left.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowDownLeftIconHandle = AnimatedIconHandle;

export const ArrowDownLeftIcon = createIcon("ArrowDownLeftIcon", {
  controls: ["c0"],
  name: "arrow-down-left",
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
          d: "m19.5 4.5-15 15m0 0h11.25m-11.25 0V8.25",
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
              translateX: [0, 3, 0],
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
