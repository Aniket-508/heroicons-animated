"use client";

// Generated from icons/arrow-trending-down.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowTrendingDownIconHandle = AnimatedIconHandle;

export const ArrowTrendingDownIcon = createIcon("ArrowTrendingDownIcon", {
  controls: ["c0"],
  name: "arrow-trending-down",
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
          translateY: [0, 2, 0],
          transition: {
            duration: 0.5,
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M2.25 6L9 12.75L13.2862 8.46383C15.3217 10.0166 16.8781 12.23 17.5919 14.8941L18.3684 17.7919",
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
          d: "M18.3684 17.7919L21.5504 12.2806M18.3684 17.7919L12.857 14.6099",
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
