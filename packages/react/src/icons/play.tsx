"use client";

// Generated from icons/play.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type PlayIconHandle = AnimatedIconHandle;

export const PlayIcon = createIcon("PlayIcon", {
  controls: ["c0"],
  name: "play",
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
          d: "M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z",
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
