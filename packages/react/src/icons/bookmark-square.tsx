"use client";

// Generated from icons/bookmark-square.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type BookmarkSquareIconHandle = AnimatedIconHandle;

export const BookmarkSquareIcon = createIcon("BookmarkSquareIcon", {
  controls: ["c0"],
  name: "bookmark-square",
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
          d: "M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6A2.25 2.25 0 0 1 6 3.75h1.5m9 0h-9",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scaleY: 1,
              scaleX: 1,
            },
            animate: {
              scaleY: [1, 1.3, 0.9, 1.05, 1],
              scaleX: [1, 0.9, 1.1, 0.95, 1],
              transition: {
                duration: 0.6,
                ease: "easeOut",
              },
            },
          },
        },
      },
    ],
  },
});
