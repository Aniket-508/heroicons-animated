"use client";

// Generated from icons/x-mark.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type XMarkIconHandle = AnimatedIconHandle;

export const XMarkIcon = createIcon("XMarkIcon", {
  controls: ["c0"],
  name: "x-mark",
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
          d: "M6 6l12 12",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              opacity: 1,
              pathLength: 1,
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
            },
          },
        },
      },
      {
        attrs: {
          d: "M18 6l-12 12",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          transition: {
            delay: 0.2,
          },
          variants: {
            normal: {
              opacity: 1,
              pathLength: 1,
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
            },
          },
        },
      },
    ],
  },
});
