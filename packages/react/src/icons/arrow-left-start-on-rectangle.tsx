"use client";

// Generated from icons/arrow-left-start-on-rectangle.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowLeftStartOnRectangleIconHandle = AnimatedIconHandle;

export const ArrowLeftStartOnRectangleIcon = createIcon("ArrowLeftStartOnRectangleIcon", {
  controls: ["c0"],
  name: "arrow-left-start-on-rectangle",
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
          d: "M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15",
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
          variants: {
            normal: {
              translateX: 0,
            },
            animate: {
              translateX: [0, -2, 0],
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
              d: "M5.25 15l-3-3m0 0 3-3m-3 3H15",
            },
            id: "n3",
            tag: "path",
          },
        ],
      },
    ],
  },
});
