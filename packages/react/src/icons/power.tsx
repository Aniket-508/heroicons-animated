"use client";

// Generated from icons/power.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type PowerIconHandle = AnimatedIconHandle;

export const PowerIcon = createIcon("PowerIcon", {
  controls: ["c0"],
  name: "power",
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
          d: "M5.636 5.636a9 9 0 1 0 12.728 0",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "center center",
          },
          variants: {
            normal: {
              opacity: 1,
              scale: 1,
            },
            animate: {
              opacity: [0.5, 1, 0.5, 1],
              scale: [1, 1.05, 1],
              transition: {
                duration: 0.5,
                ease: "easeInOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 3v9",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              y: 0,
            },
            animate: {
              y: [0, -2, 0],
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
