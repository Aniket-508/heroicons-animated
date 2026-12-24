"use client";

// Generated from icons/code-bracket.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CodeBracketIconHandle = AnimatedIconHandle;

export const CodeBracketIcon = createIcon("CodeBracketIcon", {
  controls: ["c0"],
  name: "code-bracket",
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
    mark: [12, 12],
    dashes: {
      n1: "0.032 0.064",
    },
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
    children: [
      {
        attrs: {
          d: "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              d: "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5",
              opacity: 1,
              pathLength: 1,
              pathOffset: 0,
              transition: {
                duration: 0.4,
                opacity: {
                  duration: 0.1,
                },
              },
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
              pathOffset: [1, 0],
              transition: {
                duration: 0.6,
                ease: "linear",
                opacity: {
                  duration: 0.1,
                },
              },
            },
            waiting: {
              d: "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5",
              opacity: 1,
              pathLength: 1,
              pathOffset: 0,
            },
            working: {
              d: "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5",
              opacity: 1,
              pathLength: [1, 0.1, 1],
              pathOffset: 0,
              transition: {
                duration: 1.6,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              d: "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m0 0 0 0",
              opacity: 1,
              pathLength: 1,
              pathOffset: 0,
            },
            done: {
              d: "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m0 0 0 0",
              opacity: 1,
              pathLength: 1,
              pathOffset: 0,
            },
          },
        },
      },
    ],
  },
});
