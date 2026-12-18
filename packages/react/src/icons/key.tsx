"use client";

// Generated from icons/key.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type KeyIconHandle = AnimatedIconHandle;

export const KeyIcon = createIcon("KeyIcon", {
  controls: ["c0"],
  name: "key",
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
      transition: {
        duration: 0.9,
        bounce: 0.5,
      },
      variants: {
        normal: {
          y: 0,
          rotate: 0,
        },
        animate: {
          y: [0, -3, 0, -2, 0],
          rotate: [0, 3, -3, 0],
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
