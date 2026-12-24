"use client";

// Generated from icons/arrow-top-right-on-square.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowTopRightOnSquareIconHandle = AnimatedIconHandle;

export const ArrowTopRightOnSquareIcon = createIcon("ArrowTopRightOnSquareIcon", {
  controls: ["c0"],
  name: "arrow-top-right-on-square",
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
          d: "M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M7.5 16.5L21 3m0 0h-5.25M21 3v5.25",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              scale: 1,
              translateX: 0,
              translateY: 0,
            },
            animate: {
              translateX: [0, 2, 0],
              translateY: [0, -2, 0],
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
