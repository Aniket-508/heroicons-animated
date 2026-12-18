"use client";

// Generated from icons/plus-circle.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type PlusCircleIconHandle = AnimatedIconHandle;

export const PlusCircleIcon = createIcon("PlusCircleIcon", {
  controls: ["c0"],
  name: "plus-circle",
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
          d: "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M12 9v6",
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
          d: "M9 12h6",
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
