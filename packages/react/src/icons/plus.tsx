"use client";

// Generated from icons/plus.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type PlusIconHandle = AnimatedIconHandle;

export const PlusIcon = createIcon("PlusIcon", {
  controls: ["c0"],
  name: "plus",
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
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
      variants: {
        normal: {
          rotate: 0,
        },
        animate: {
          rotate: 180,
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M5 12h14",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M12 5v14",
        },
        id: "n2",
        tag: "path",
      },
    ],
  },
});
