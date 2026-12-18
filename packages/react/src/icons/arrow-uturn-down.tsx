"use client";

// Generated from icons/arrow-uturn-down.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowUturnDownIconHandle = AnimatedIconHandle;

export const ArrowUturnDownIcon = createIcon("ArrowUturnDownIcon", {
  controls: ["c0"],
  name: "arrow-uturn-down",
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
          d: "M9 21V9a6 6 0 0 1 12 0v3",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {},
        id: "n2",
        tag: "g",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              scaleY: 1,
              y: 0,
              opacity: 1,
            },
            animate: {
              scaleY: [1, 1.15, 1],
              y: [0, 1.5, 0],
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
              d: "m15 15-6 6m0 0-6-6m6 6",
            },
            id: "n3",
            tag: "path",
          },
        ],
      },
    ],
  },
});
