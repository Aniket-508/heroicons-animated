"use client";

// Generated from icons/shield-exclamation.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ShieldExclamationIconHandle = AnimatedIconHandle;

export const ShieldExclamationIcon = createIcon("ShieldExclamationIcon", {
  controls: ["c0"],
  name: "shield-exclamation",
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
          d: "M12 1.964A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.25-8.25-3.286Z",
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
