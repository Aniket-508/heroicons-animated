"use client";

// Generated from icons/x-circle.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type XCircleIconHandle = AnimatedIconHandle;

export const XCircleIcon = createIcon("XCircleIcon", {
  controls: ["c0"],
  name: "x-circle",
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
          d: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "m9.75 9.75 4.5 4.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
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
          d: "m14.25 9.75-4.5 4.5",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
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
