"use client";

// Generated from icons/arrows-up-down.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowsUpDownIconHandle = AnimatedIconHandle;

export const ArrowsUpDownIcon = createIcon("ArrowsUpDownIcon", {
  controls: ["c0"],
  name: "arrows-up-down",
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
        attrs: {},
        id: "n1",
        tag: "g",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              translateY: 0,
            },
            animate: {
              translateY: [0, -2, 0],
              transition: {
                duration: 0.5,
                times: [0, 0.4, 1],
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5",
            },
            id: "n2",
            tag: "path",
          },
        ],
      },
      {
        attrs: {},
        id: "n3",
        tag: "g",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              translateY: 0,
            },
            animate: {
              translateY: [0, 2, 0],
              transition: {
                duration: 0.5,
                times: [0, 0.4, 1],
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M21 16.5L16.5 21m0 0L12 16.5m4.5 4.5V7.5",
            },
            id: "n4",
            tag: "path",
          },
        ],
      },
    ],
  },
});
