"use client";

// Generated from icons/arrows-pointing-in.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowsPointingInIconHandle = AnimatedIconHandle;

export const ArrowsPointingInIcon = createIcon("ArrowsPointingInIcon", {
  controls: ["c0"],
  name: "arrows-pointing-in",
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
              translateX: 0,
              translateY: 0,
            },
            animate: {
              translateX: [0, 2, 0],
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
              d: "M9 9V4.5M9 9H4.5M9 9 3.75 3.75",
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
              translateX: 0,
              translateY: 0,
            },
            animate: {
              translateX: [0, 2, 0],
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
              d: "M9 15v4.5M9 15H4.5M9 15l-5.25 5.25",
            },
            id: "n4",
            tag: "path",
          },
        ],
      },
      {
        attrs: {},
        id: "n5",
        tag: "g",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              translateX: 0,
              translateY: 0,
            },
            animate: {
              translateX: [0, -2, 0],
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
              d: "M15 9h4.5M15 9V4.5M15 9l5.25-5.25",
            },
            id: "n6",
            tag: "path",
          },
        ],
      },
      {
        attrs: {},
        id: "n7",
        tag: "g",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              translateX: 0,
              translateY: 0,
            },
            animate: {
              translateX: [0, -2, 0],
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
              d: "M15 15h4.5M15 15v4.5m0-4.5 5.25 5.25",
            },
            id: "n8",
            tag: "path",
          },
        ],
      },
    ],
  },
});
