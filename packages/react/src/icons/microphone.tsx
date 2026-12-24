"use client";

// Generated from icons/microphone.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type MicrophoneIconHandle = AnimatedIconHandle;

export const MicrophoneIcon = createIcon("MicrophoneIcon", {
  controls: ["c0"],
  name: "microphone",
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
    mark: [20, 5],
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
      overflow: "visible",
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
          d: "M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5",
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
              y: 0,
            },
            animate: {
              y: [0, -3, 0, -2, 0],
              transition: {
                duration: 0.6,
                ease: "easeInOut",
              },
            },
            waiting: {
              y: 0,
            },
            working: {
              y: [0, -2, 0, -1, 0],
              transition: {
                duration: 1,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              y: 0,
            },
            done: {
              y: 0,
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z",
            },
            id: "n3",
            tag: "path",
          },
        ],
      },
    ],
  },
});
