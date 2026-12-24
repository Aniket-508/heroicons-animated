"use client";

// Generated from icons/wrench.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type WrenchIconHandle = AnimatedIconHandle;

export const WrenchIcon = createIcon("WrenchIcon", {
  controls: ["c0"],
  name: "wrench",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        label: "animate",
      },
    ],
  ],
  states: {
    mark: [18, 18],
  },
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
      variants: {
        normal: {
          rotate: 0,
          transition: {
            duration: 0.25,
            ease: "easeOut",
          },
        },
        animate: {
          rotate: [0, 12, -14, 4, 0],
          transition: {
            duration: 1.05,
            times: [0, 0.42, 0.68, 0.88, 1],
            ease: ["easeInOut", "easeInOut", "easeOut", "easeOut"],
          },
        },
        waiting: {
          rotate: 0,
        },
        working: {
          rotate: [0, -32, 0],
          transition: {
            duration: 1.1,
            times: [0, 0.6, 1],
            ease: "easeInOut",
            repeat: Infinity,
          },
        },
        failed: {
          rotate: 0,
        },
        done: {
          rotate: 0,
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M21.75 6.75a4.5 4.5 0 0 1-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 1 1-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 0 1 6.336-4.486l-3.276 3.276a3.004 3.004 0 0 0 2.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852Z",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M4.867 19.125h.008v.008h-.008v-.008Z",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        },
        id: "n2",
        tag: "path",
      },
    ],
  },
});
