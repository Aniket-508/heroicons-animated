"use client";

// Generated from icons/paper-airplane.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type PaperAirplaneIconHandle = AnimatedIconHandle;

export const PaperAirplaneIcon = createIcon("PaperAirplaneIcon", {
  controls: ["c0"],
  name: "paper-airplane",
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
    mark: [18.25, 18.5],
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
        attrs: {},
        id: "n1",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              x: 0,
              y: 0,
            },
            animate: {
              scale: [1, 0.8, 1, 1, 1],
              x: [0, "-10%", "125%", "-150%", 0],
              transition: {
                default: {
                  ease: "easeInOut",
                  duration: 1.2,
                },
                x: {
                  ease: "easeInOut",
                  duration: 1.2,
                  times: [0, 0.25, 0.5, 0.5, 1],
                },
              },
            },
            waiting: {
              scale: 1,
              x: 0,
              y: 0,
            },
            working: {
              scale: 1,
              x: [0, 1.5, 0, -1, 0],
              y: [0, -1.25, 0, 1, 0],
              transition: {
                duration: 1.6,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scale: 0.85,
              x: -1.5,
              y: -1.5,
            },
            done: {
              scale: 0.85,
              x: -1.5,
              y: -1.5,
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5",
            },
            id: "n2",
            tag: "path",
          },
        ],
      },
    ],
  },
});
