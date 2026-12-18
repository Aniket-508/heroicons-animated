"use client";

// Generated from icons/bars-3-bottom-right.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type Bars3BottomRightIconHandle = AnimatedIconHandle;

export const Bars3BottomRightIcon = createIcon("Bars3BottomRightIcon", {
  controls: ["c0"],
  name: "bars-3-bottom-right",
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
          d: "M3.75 6.75h16.5",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              translateX: 0,
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
            animate: {
              translateX: [0, 3, 0],
              transition: {
                duration: 0.4,
                ease: "easeInOut",
                delay: 0,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M3.75 12h16.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              translateX: 0,
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
            animate: {
              translateX: [0, 3, 0],
              transition: {
                duration: 0.4,
                ease: "easeInOut",
                delay: 0.05,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 17.25h8.25",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              translateX: 0,
              pathLength: 1,
              pathOffset: 0,
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
            animate: {
              translateX: [0, 2, 0],
              pathLength: [1, 0.5, 1],
              pathOffset: [0, 0.5, 0],
              transition: {
                duration: 0.5,
                ease: "easeInOut",
                delay: 0.15,
              },
            },
          },
        },
      },
    ],
  },
});
