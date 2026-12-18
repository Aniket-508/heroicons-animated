"use client";

// Generated from icons/bars-arrow-down.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type BarsArrowDownIconHandle = AnimatedIconHandle;

export const BarsArrowDownIcon = createIcon("BarsArrowDownIcon", {
  controls: ["c0"],
  name: "bars-arrow-down",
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
          d: "M3 4.5h14.25M3 9h9.75M3 13.5h9.75",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M17.25 9v12m0 0-3.75-3.75M17.25 21L21 17.25",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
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
      },
    ],
  },
});
