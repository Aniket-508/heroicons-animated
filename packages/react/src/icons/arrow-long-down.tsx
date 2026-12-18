"use client";

// Generated from icons/arrow-long-down.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowLongDownIconHandle = AnimatedIconHandle;

export const ArrowLongDownIcon = createIcon("ArrowLongDownIcon", {
  controls: ["c0"],
  name: "arrow-long-down",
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
          d: "M15.75 17.25 12 21m0 0-3.75-3.75",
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
              translateY: [0, -3, 0],
              transition: {
                duration: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 21V3",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              d: "M12 21V3",
            },
            animate: {
              d: ["M12 21V3", "M12 18V3", "M12 21V3"],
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
