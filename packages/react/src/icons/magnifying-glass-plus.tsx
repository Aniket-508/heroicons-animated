"use client";

// Generated from icons/magnifying-glass-plus.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type MagnifyingGlassPlusIconHandle = AnimatedIconHandle;

export const MagnifyingGlassPlusIcon = createIcon("MagnifyingGlassPlusIcon", {
  controls: ["c0"],
  name: "magnifying-glass-plus",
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
          d: "m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M10.5 7.5v6",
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
          d: "M7.5 10.5h6",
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
