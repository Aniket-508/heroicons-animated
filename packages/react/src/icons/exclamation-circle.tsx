"use client";

// Generated from icons/exclamation-circle.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ExclamationCircleIconHandle = AnimatedIconHandle;

export const ExclamationCircleIcon = createIcon("ExclamationCircleIcon", {
  controls: ["c0"],
  name: "exclamation-circle",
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
          d: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {},
        id: "n2",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originX: "50%",
            originY: "50%",
          },
          variants: {
            normal: {
              opacity: 1,
              scale: 1,
            },
            animate: {
              opacity: [1, 0.4, 1],
              scale: [1, 1.1, 1],
              transition: {
                duration: 0.8,
                repeat: Infinity,
                ease: "easeInOut",
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M12 9v3.75",
            },
            id: "n3",
            tag: "path",
          },
          {
            attrs: {
              d: "M12 15.75h.008v.008H12v-.008Z",
            },
            id: "n4",
            tag: "path",
          },
        ],
      },
    ],
  },
});
