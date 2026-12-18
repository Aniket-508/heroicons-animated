"use client";

// Generated from icons/square-2-stack.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type Square2StackIconHandle = AnimatedIconHandle;

export const Square2StackIcon = createIcon("Square2StackIcon", {
  controls: ["c0"],
  name: "square-2-stack",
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
          d: "M16.5 8.25V6a2.25 2.25 0 0 0-2.25-2.25H6A2.25 2.25 0 0 0 3.75 6v8.25A2.25 2.25 0 0 0 6 16.5h2.25",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              x: 0,
              y: 0,
              opacity: 1,
            },
            animate: {
              x: [-4, 0],
              y: [-4, 0],
              opacity: [0, 1],
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M16.5 8.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-7.5A2.25 2.25 0 0 1 8.25 18v-1.5m8.25-8.25h-6a2.25 2.25 0 0 0-2.25 2.25v6",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              x: 0,
              y: 0,
            },
            animate: {
              x: [0, 1, 0],
              y: [0, 1, 0],
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
