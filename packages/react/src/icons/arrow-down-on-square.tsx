"use client";

// Generated from icons/arrow-down-on-square.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowDownOnSquareIconHandle = AnimatedIconHandle;

export const ArrowDownOnSquareIcon = createIcon("ArrowDownOnSquareIcon", {
  controls: ["c0"],
  name: "arrow-down-on-square",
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
          d: "M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M9 12l3 3m0 0 3-3m-3 3V2.25",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              translateY: 0,
            },
            animate: {
              translateY: [0, -2, 2, 0],
              transition: {
                duration: 0.4,
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
