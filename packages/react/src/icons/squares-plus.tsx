"use client";

// Generated from icons/squares-plus.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type SquaresPlusIconHandle = AnimatedIconHandle;

export const SquaresPlusIcon = createIcon("SquaresPlusIcon", {
  controls: ["c0"],
  name: "squares-plus",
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
          d: "M6 10.5h2.25a2.25 2.25 0 0 0 2.25-2.25V6a2.25 2.25 0 0 0-2.25-2.25H6A2.25 2.25 0 0 0 3.75 6v2.25A2.25 2.25 0 0 0 6 10.5Zm0 9.75h2.25A2.25 2.25 0 0 0 10.5 18v-2.25a2.25 2.25 0 0 0-2.25-2.25H6a2.25 2.25 0 0 0-2.25 2.25V18A2.25 2.25 0 0 0 6 20.25Zm9.75-9.75H18a2.25 2.25 0 0 0 2.25-2.25V6A2.25 2.25 0 0 0 18 3.75h-2.25A2.25 2.25 0 0 0 13.5 6v2.25a2.25 2.25 0 0 0 2.25 2.25Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M16.875 13.5v6.75",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
              transition: {
                delay: 0.3,
                duration: 0.2,
                opacity: {
                  duration: 0.1,
                  delay: 0.3,
                },
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M13.5 16.875h6.75",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
              transition: {
                delay: 0.6,
                duration: 0.2,
                opacity: {
                  duration: 0.1,
                  delay: 0.6,
                },
              },
            },
          },
        },
      },
    ],
  },
});
