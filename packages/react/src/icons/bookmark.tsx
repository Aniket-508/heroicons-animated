"use client";

// Generated from icons/bookmark.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type BookmarkIconHandle = AnimatedIconHandle;

export const BookmarkIcon = createIcon("BookmarkIcon", {
  controls: ["c0"],
  name: "bookmark",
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
          d: "M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z",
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
