"use client";

// Generated from icons/arrow-long-up.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowLongUpIconHandle = AnimatedIconHandle;

export const ArrowLongUpIcon = createIcon("ArrowLongUpIcon", {
  controls: ["c0"],
  name: "arrow-long-up",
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
          d: "M8.25 6.75 12 3m0 0 3.75 3.75",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              translateY: 0,
            },
            animate: {
              translateY: [0, 3, 0],
              transition: {
                duration: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 3v18",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              d: "M12 3v18",
            },
            animate: {
              d: ["M12 3v18", "M12 6v15", "M12 3v18"],
              transition: {
                duration: 0.4,
              },
            },
          },
        },
      },
    ],
  },
});
