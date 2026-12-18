"use client";

// Generated from icons/exclamation-triangle.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ExclamationTriangleIconHandle = AnimatedIconHandle;

export const ExclamationTriangleIcon = createIcon("ExclamationTriangleIcon", {
  controls: ["c0"],
  name: "exclamation-triangle",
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
          d: "M2.697 16.126c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126Z",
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
              d: "M12 15.75h.007v.008H12v-.008Z",
            },
            id: "n4",
            tag: "path",
          },
        ],
      },
    ],
  },
});
