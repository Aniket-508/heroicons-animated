"use client";

// Generated from icons/arrow-long-right.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowLongRightIconHandle = AnimatedIconHandle;

export const ArrowLongRightIcon = createIcon("ArrowLongRightIcon", {
  controls: ["c0"],
  name: "arrow-long-right",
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
          d: "M17.25 8.25 21 12m0 0-3.75 3.75",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              translateX: 0,
            },
            animate: {
              translateX: [0, -3, 0],
              transition: {
                duration: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M21 12H3",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              d: "M21 12H3",
            },
            animate: {
              d: ["M21 12H3", "M18 12H3", "M21 12H3"],
              transition: {
                duration: 0.4,
              },
            },
          },
        },
      },
    ],
  },
});
