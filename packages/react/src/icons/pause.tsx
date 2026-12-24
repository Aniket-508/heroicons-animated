"use client";

// Generated from icons/pause.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type PauseIconHandle = AnimatedIconHandle;

export const PauseIcon = createIcon("PauseIcon", {
  controls: ["c0"],
  name: "pause",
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
          d: "M15.75 5.25v13.5",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              y: 0,
            },
            animate: {
              y: [0, 0, 2, 0],
              transition: {
                times: [0, 0.2, 0.5, 1],
                duration: 0.5,
                stiffness: 260,
                damping: 20,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M8.25 5.25v13.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              y: 0,
            },
            animate: {
              y: [0, 2, 0, 0],
              transition: {
                times: [0, 0.2, 0.5, 1],
                duration: 0.5,
                stiffness: 260,
                damping: 20,
              },
            },
          },
        },
      },
    ],
  },
});
