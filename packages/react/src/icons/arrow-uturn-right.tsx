"use client";

// Generated from icons/arrow-uturn-right.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowUturnRightIconHandle = AnimatedIconHandle;

export const ArrowUturnRightIcon = createIcon("ArrowUturnRightIcon", {
  controls: ["c0"],
  name: "arrow-uturn-right",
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
          d: "M21 9H9a6 6 0 0 0 0 12h3",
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
              scaleX: 1,
              x: 0,
              opacity: 1,
            },
            animate: {
              scaleX: [1, 1.15, 1],
              x: [0, 1.5, 0],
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
              d: "m15 15 6-6m0 0-6-6m6 6",
            },
            id: "n3",
            tag: "path",
          },
        ],
      },
    ],
  },
});
