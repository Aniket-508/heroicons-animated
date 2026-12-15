"use client";

// Generated from icons/check.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CheckIconHandle = AnimatedIconHandle;

export const CheckIcon = createIcon("CheckIcon", {
  controls: ["c0"],
  name: "check",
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
          d: "m4.5 12.75 6 6 9-13.5",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              opacity: 1,
              pathLength: 1,
              scale: 1,
              transition: {
                duration: 0.3,
                opacity: {
                  duration: 0.1,
                },
              },
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
              scale: [0.5, 1],
              transition: {
                duration: 0.4,
                opacity: {
                  duration: 0.1,
                },
              },
            },
          },
        },
      },
    ],
  },
});
