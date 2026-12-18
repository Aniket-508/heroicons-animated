"use client";

// Generated from icons/chart-pie.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ChartPieIconHandle = AnimatedIconHandle;

export const ChartPieIcon = createIcon("ChartPieIcon", {
  controls: ["c0"],
  name: "chart-pie",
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
          d: "M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            type: "spring",
            stiffness: 250,
            damping: 15,
            bounce: 0.6,
          },
          variants: {
            normal: {
              translateX: 0,
              translateY: 0,
            },
            animate: {
              translateX: 1.1,
              translateY: -1.1,
            },
          },
        },
      },
    ],
  },
});
