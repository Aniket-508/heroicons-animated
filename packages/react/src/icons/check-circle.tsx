"use client";

// Generated from icons/check-circle.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CheckCircleIconHandle = AnimatedIconHandle;

export const CheckCircleIcon = createIcon("CheckCircleIcon", {
  controls: ["c0"],
  name: "check-circle",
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
          d: "M9 12.75 11.25 15 15 9.75",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              pathLength: 1,
              opacity: 1,
              transition: {
                duration: 0.3,
              },
            },
            animate: {
              pathLength: [0, 1],
              opacity: [0, 1],
              transition: {
                pathLength: {
                  duration: 0.4,
                  ease: "easeInOut",
                },
                opacity: {
                  duration: 0.4,
                  ease: "easeInOut",
                },
              },
            },
          },
        },
      },
    ],
  },
});
