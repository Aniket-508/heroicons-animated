"use client";

// Generated from icons/envelope.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type EnvelopeIconHandle = AnimatedIconHandle;

export const EnvelopeIcon = createIcon("EnvelopeIcon", {
  controls: ["c0"],
  name: "envelope",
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
    mark: [18.25, 18.25],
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
          rotate: 0,
          y: 0,
        },
        animate: {
          rotate: [0, -5, 5, -3, 3, 0],
          transition: {
            duration: 0.5,
            ease: "easeInOut",
          },
        },
        waiting: {
          rotate: 0,
          y: 0,
        },
        working: {
          rotate: 0,
          y: [0, -2, 0, 1, 0],
          transition: {
            duration: 1.4,
            ease: "easeInOut",
            repeat: Infinity,
          },
        },
        failed: {
          rotate: 0,
          y: 0,
        },
        done: {
          rotate: 0,
          y: 0,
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
              d: "M21.75 6.75V17.25C21.75 18.4926 20.7426 19.5 19.5 19.5H4.5C3.25736 19.5 2.25 18.4926 2.25 17.25V6.75M21.75 6.75C21.75 5.50736 20.7426 4.5 19.5 4.5H4.5C3.25736 4.5 2.25 5.50736 2.25 6.75M21.75 6.75V6.99271C21.75 7.77405 21.3447 8.49945 20.6792 8.90894L13.1792 13.5243C12.4561 13.9694 11.5439 13.9694 10.8208 13.5243L3.32078 8.90894C2.65535 8.49945 2.25 7.77405 2.25 6.99271V6.75",
            },
            id: "n2",
            tag: "path",
          },
        ],
      },
    ],
  },
});
