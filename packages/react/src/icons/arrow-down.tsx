"use client";

// Generated from icons/arrow-down.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ArrowDownIconHandle = AnimatedIconHandle;

export const ArrowDownIcon = createIcon("ArrowDownIcon", {
  controls: ["c0"],
  name: "arrow-down",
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
          d: "M19.5 13.5 12 21m0 0-7.5-7.5",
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
