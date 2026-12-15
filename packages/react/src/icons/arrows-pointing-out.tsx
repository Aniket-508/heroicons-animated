"use client";

// Generated from icons/arrows-pointing-out.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowsPointingOutIconHandle = AnimatedIconHandle;

export const ArrowsPointingOutIcon = createIcon("ArrowsPointingOutIcon", {
  controls: ["c0"],
  name: "arrows-pointing-out",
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
              d: "M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9",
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
              d: "M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15",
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
              d: "M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9",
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
              d: "M20.25 20.25h-4.5m4.5 0v-4.5m0 4.5L15 15",
            },
            id: "n8",
            tag: "path",
          },
        ],
      },
    ],
  },
});
