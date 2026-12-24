"use client";

// Generated from icons/link.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type LinkIconHandle = AnimatedIconHandle;

export const LinkIcon = createIcon("LinkIcon", {
  controls: ["c0"],
  name: "link",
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
          d: "M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            initial: {
              pathLength: 1,
              pathOffset: 0,
              rotate: 0,
            },
            animate: {
              pathLength: [1, 0.97, 1, 0.97, 1],
              pathOffset: [0, 0.05, 0, 0.05, 0],
              rotate: [0, -5, 0],
              transition: {
                rotate: {
                  duration: 0.5,
                },
                duration: 1,
                times: [0, 0.2, 0.4, 0.6, 1],
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
