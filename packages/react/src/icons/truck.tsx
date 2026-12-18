"use client";

// Generated from icons/truck.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type TruckIconHandle = AnimatedIconHandle;

export const TruckIcon = createIcon("TruckIcon", {
  controls: ["c0"],
  name: "truck",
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
      class: "overflow-visible",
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
          "stroke-linecap": "round",
          "stroke-width": "1.5",
          x1: "0",
          x2: "5",
          y1: "8",
          y2: "8",
        },
        id: "n1",
        tag: "line",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 0,
              x: 0,
              scaleX: 0,
            },
            animate: {
              opacity: [0, 0.7, 0.5, 0],
              x: [0, -4, -10, -16],
              scaleX: [0.2, 1, 0.8, 0.3],
              transition: {
                duration: 0.5,
                ease: "easeOut",
                repeat: Infinity,
                delay: 0,
                times: [0, 0.2, 0.6, 1],
              },
            },
          },
        },
      },
      {
        attrs: {
          "stroke-linecap": "round",
          "stroke-width": "1.5",
          x1: "-1",
          x2: "6",
          y1: "11",
          y2: "11",
        },
        id: "n2",
        tag: "line",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 0,
              x: 0,
              scaleX: 0,
            },
            animate: {
              opacity: [0, 0.7, 0.5, 0],
              x: [0, -4, -10, -16],
              scaleX: [0.2, 1, 0.8, 0.3],
              transition: {
                duration: 0.5,
                ease: "easeOut",
                repeat: Infinity,
                delay: 0.08,
                times: [0, 0.2, 0.6, 1],
              },
            },
          },
        },
      },
      {
        attrs: {
          "stroke-linecap": "round",
          "stroke-width": "1.5",
          x1: "0",
          x2: "4",
          y1: "14",
          y2: "14",
        },
        id: "n3",
        tag: "line",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 0,
              x: 0,
              scaleX: 0,
            },
            animate: {
              opacity: [0, 0.7, 0.5, 0],
              x: [0, -4, -10, -16],
              scaleX: [0.2, 1, 0.8, 0.3],
              transition: {
                duration: 0.5,
                ease: "easeOut",
                repeat: Infinity,
                delay: 0.16,
                times: [0, 0.2, 0.6, 1],
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              x: 0,
              y: 0,
            },
            animate: {
              y: [0, -1, 0, -0.5, 0],
              transition: {
                duration: 0.4,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop",
              },
            },
          },
        },
      },
    ],
  },
});
