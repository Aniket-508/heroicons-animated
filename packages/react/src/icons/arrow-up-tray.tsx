"use client";

// Generated from icons/arrow-up-tray.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowUpTrayIconHandle = AnimatedIconHandle;

export const ArrowUpTrayIcon = createIcon("ArrowUpTrayIcon", {
  controls: ["c0"],
  name: "arrow-up-tray",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        label: "animate",
      },
    ],
  ],
  states: {
    mark: [12, 10.5],
  },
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
          d: "M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {},
        id: "n2",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              translateY: 0,
            },
            animate: {
              translateY: [0, -2, 0],
              transition: {
                duration: 0.5,
                times: [0, 0.4, 1],
              },
            },
            waiting: {
              opacity: 1,
              translateY: 0,
            },
            working: {
              opacity: [1, 0, 0, 1],
              translateY: [0, -4, 4, 0],
              transition: {
                duration: 1.1,
                times: [0, 0.45, 0.46, 1],
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              opacity: 0,
              translateY: 0,
            },
            done: {
              opacity: 0,
              translateY: -4,
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M7.5 7.5L12 3m0 0 4.5 4.5M12 3v13.5",
            },
            id: "n3",
            tag: "path",
          },
        ],
      },
    ],
  },
});
