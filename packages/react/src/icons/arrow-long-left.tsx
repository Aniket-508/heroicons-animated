"use client";

// Generated from icons/arrow-long-left.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowLongLeftIconHandle = AnimatedIconHandle;

export const ArrowLongLeftIcon = createIcon("ArrowLongLeftIcon", {
  controls: ["c0"],
  name: "arrow-long-left",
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
          d: "M6.75 15.75 3 12m0 0 3.75-3.75",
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
              translateX: [0, 3, 0],
              transition: {
                duration: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M3 12h18",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              d: "M3 12h18",
            },
            animate: {
              d: ["M3 12h18", "M6 12h15", "M3 12h18"],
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
