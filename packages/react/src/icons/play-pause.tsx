"use client";

// Generated from icons/play-pause.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type PlayPauseIconHandle = AnimatedIconHandle;

export const PlayPauseIcon = createIcon("PlayPauseIcon", {
  controls: ["c0"],
  name: "play-pause",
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
          d: "M21 7.5V18M15 7.5V18M3 16.811V8.69c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 0 1 0 1.954l-7.108 4.061A1.125 1.125 0 0 1 3 16.811Z",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              x: 0,
              rotate: 0,
            },
            animate: {
              x: [0, -1, 2, 0],
              rotate: [0, -10, 0, 0],
              transition: {
                duration: 0.5,
                times: [0, 0.2, 0.5, 1],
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
