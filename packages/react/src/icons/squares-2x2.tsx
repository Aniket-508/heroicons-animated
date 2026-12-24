"use client";

// Generated from icons/squares-2x2.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type Squares2X2IconHandle = AnimatedIconHandle;

export const Squares2X2Icon = createIcon("Squares2X2Icon", {
  controls: ["c0"],
  name: "squares-2x2",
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
          d: "M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6Z",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              scale: 1,
            },
            animate: {
              opacity: [0, 1],
              scale: [0.6, 1],
              transition: {
                duration: 0.35,
                delay: 0,
                type: "spring",
                stiffness: 260,
                damping: 20,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6Z",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              scale: 1,
            },
            animate: {
              opacity: [0, 1],
              scale: [0.6, 1],
              transition: {
                duration: 0.35,
                delay: 0.08,
                type: "spring",
                stiffness: 260,
                damping: 20,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              scale: 1,
            },
            animate: {
              opacity: [0, 1],
              scale: [0.6, 1],
              transition: {
                duration: 0.35,
                delay: 0.24,
                type: "spring",
                stiffness: 260,
                damping: 20,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25Z",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              scale: 1,
            },
            animate: {
              opacity: [0, 1],
              scale: [0.6, 1],
              transition: {
                duration: 0.35,
                delay: 0.32,
                type: "spring",
                stiffness: 260,
                damping: 20,
              },
            },
          },
        },
      },
    ],
  },
});
