"use client";

// Generated from icons/no-symbol.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type NoSymbolIconHandle = AnimatedIconHandle;

export const NoSymbolIcon = createIcon("NoSymbolIcon", {
  controls: ["c0"],
  name: "no-symbol",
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
        attrs: {},
        id: "n1",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "center center",
          },
          variants: {
            normal: {
              scale: 1,
            },
            animate: {
              scale: [1, 1.1, 1],
              transition: {
                duration: 0.4,
                ease: "easeInOut",
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636",
            },
            id: "n2",
            tag: "path",
          },
        ],
      },
      {
        attrs: {
          d: "M18.364 18.364L5.636 5.636",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              pathLength: 1,
              opacity: 1,
            },
            animate: {
              pathLength: [0, 1],
              pathOffset: [1, 0],
              opacity: [0, 1],
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
    ],
  },
});
