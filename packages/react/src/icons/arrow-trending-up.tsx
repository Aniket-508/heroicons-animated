"use client";

// Generated from icons/arrow-trending-up.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowTrendingUpIconHandle = AnimatedIconHandle;

export const ArrowTrendingUpIcon = createIcon("ArrowTrendingUpIcon", {
  controls: ["c0"],
  name: "arrow-trending-up",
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
    motion: {
      controls: "c0",
      initial: "normal",
      variants: {
        normal: {
          translateX: 0,
          translateY: 0,
        },
        animate: {
          translateX: [0, 2, 0],
          translateY: [0, -2, 0],
          transition: {
            duration: 0.5,
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M2.25 18L9 11.25L13.3064 15.5564C14.5101 13.188 16.5042 11.2022 19.1203 10.0375L21.8609 8.81726",
        },
        id: "n1",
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
                duration: 0.4,
                opacity: {
                  duration: 0.1,
                },
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M21.8609 8.81726L15.9196 6.53662M21.8609 8.81726L19.5802 14.7585",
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
              pathOffset: [0.5, 0],
              transition: {
                delay: 0.3,
                duration: 0.3,
                opacity: {
                  duration: 0.1,
                  delay: 0.3,
                },
              },
            },
          },
        },
      },
    ],
  },
});
