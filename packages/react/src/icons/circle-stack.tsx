"use client";

// Generated from icons/circle-stack.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CircleStackIconHandle = AnimatedIconHandle;

export const CircleStackIcon = createIcon("CircleStackIcon", {
  controls: ["c0"],
  name: "circle-stack",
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
    mark: [18, 18.25],
    notched: ["n1"],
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
          scaleY: 1,
        },
        animate: {
          scaleY: [1, 1.08, 1],
          transition: {
            duration: 0.4,
            ease: "easeInOut",
          },
        },
        waiting: {
          scaleY: 1,
        },
        working: {
          scaleY: [1, 1.08, 0.96, 1],
          transition: {
            duration: 1.1,
            ease: "easeInOut",
            repeat: Infinity,
          },
        },
        failed: {
          scaleY: 1,
        },
        done: {
          scaleY: 1,
        },
      },
    },
    children: [
      {
        attrs: {},
        id: "n1",
        tag: "g",
        children: [
          {
            attrs: {
              d: "M20.25 6.375C20.25 8.65317 16.5563 10.5 12 10.5C7.44365 10.5 3.75 8.65317 3.75 6.375M20.25 6.375C20.25 4.09683 16.5563 2.25 12 2.25C7.44365 2.25 3.75 4.09683 3.75 6.375M20.25 6.375V17.625C20.25 19.9032 16.5563 21.75 12 21.75C7.44365 21.75 3.75 19.9032 3.75 17.625V6.375M20.25 6.375V10.125M3.75 6.375V10.125M20.25 10.125V13.875C20.25 16.1532 16.5563 18 12 18C7.44365 18 3.75 16.1532 3.75 13.875V10.125M20.25 10.125C20.25 12.4032 16.5563 14.25 12 14.25C7.44365 14.25 3.75 12.4032 3.75 10.125",
            },
            id: "n2",
            tag: "path",
          },
        ],
      },
    ],
  },
});
