"use client";

// Generated from icons/stop-circle.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type StopCircleIconHandle = AnimatedIconHandle;

export const StopCircleIcon = createIcon("StopCircleIcon", {
  controls: ["c0"],
  name: "stop-circle",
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
    motion: {
      controls: "c0",
      initial: "normal",
      style: {
        transformBox: "fill-box",
        transformOrigin: "center",
      },
      variants: {
        normal: {
          scale: 1,
        },
        animate: {
          scale: [1, 0.9, 1],
          transition: {
            duration: 0.2,
            ease: "easeInOut",
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874c0 .311-.252.563-.563.563H9.564A.562.562 0 0 1 9 14.437V9.564Z",
        },
        id: "n2",
        tag: "path",
      },
    ],
  },
});
