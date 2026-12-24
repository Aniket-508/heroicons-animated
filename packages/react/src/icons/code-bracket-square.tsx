"use client";

// Generated from icons/code-bracket-square.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CodeBracketSquareIconHandle = AnimatedIconHandle;

export const CodeBracketSquareIcon = createIcon("CodeBracketSquareIcon", {
  controls: ["c0"],
  name: "code-bracket-square",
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
          d: "M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M9.75 9.75L7.5 12l2.25 2.25",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              x: 0,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              x: [0, -1.5, 0],
              rotate: [0, 6, 0],
              opacity: 1,
              transition: {
                duration: 0.5,
                ease: "easeInOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M14.25 9.75 16.5 12l-2.25 2.25",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              x: 0,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              x: [0, 1.5, 0],
              rotate: [0, -6, 0],
              opacity: 1,
              transition: {
                duration: 0.5,
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
