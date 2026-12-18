"use client";

// Generated from icons/play-circle.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type PlayCircleIconHandle = AnimatedIconHandle;

export const PlayCircleIcon = createIcon("PlayCircleIcon", {
  controls: ["c0"],
  name: "play-circle",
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
          d: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z",
        },
        id: "n2",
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
