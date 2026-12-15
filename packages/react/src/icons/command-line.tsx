"use client";

// Generated from icons/command-line.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CommandLineIconHandle = AnimatedIconHandle;

export const CommandLineIcon = createIcon("CommandLineIcon", {
  controls: ["c0"],
  name: "command-line",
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
          d: "M5.25 20.25H18.75C19.9926 20.25 21 19.2426 21 18V6C21 4.75736 19.9926 3.75 18.75 3.75H5.25C4.00736 3.75 3 4.75736 3 6V18C3 19.2426 4.00736 20.25 5.25 20.25Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M6.75 7.5L9.75 9.75L6.75 12",
        },
        id: "n2",
        tag: "path",
      },
      {
        attrs: {
          d: "M11.25 12H14.25",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [1, 0, 1],
              transition: {
                duration: 0.8,
                ease: "linear",
                repeat: Infinity,
              },
            },
          },
        },
      },
    ],
  },
});
