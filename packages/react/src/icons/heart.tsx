"use client";

// Generated from icons/heart.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type HeartIconHandle = AnimatedIconHandle;

export const HeartIcon = createIcon("HeartIcon", {
  controls: ["c0"],
  name: "heart",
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
      transition: {
        duration: 0.45,
        repeat: 2,
      },
      variants: {
        normal: {
          scale: 1,
        },
        animate: {
          scale: [1, 1.08, 1],
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
