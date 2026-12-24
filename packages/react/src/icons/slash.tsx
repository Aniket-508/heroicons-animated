"use client";

// Generated from icons/slash.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type SlashIconHandle = AnimatedIconHandle;

export const SlashIcon = createIcon("SlashIcon", {
  controls: ["c0"],
  name: "slash",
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
          d: "m9 20.247 6-16.5",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              pathLength: 1,
              pathOffset: 0,
              transition: {
                duration: 0.4,
                opacity: {
                  duration: 0.1,
                },
              },
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
              pathOffset: [1, 0],
              transition: {
                duration: 0.6,
                ease: "linear",
                opacity: {
                  duration: 0.1,
                },
              },
            },
          },
        },
      },
    ],
  },
});
