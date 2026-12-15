"use client";

// Generated from icons/tag.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type TagIconHandle = AnimatedIconHandle;

export const TagIcon = createIcon("TagIcon", {
  controls: ["c0"],
  name: "tag",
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
    motion: {
      controls: "c0",
      initial: "normal",
      style: {
        originX: "25%",
        originY: "25%",
      },
      variants: {
        normal: {
          rotate: 0,
        },
        animate: {
          rotate: [0, -10, 8, -5, 3, 0],
          transition: {
            duration: 0.5,
            ease: "easeInOut",
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M9.56802 3H5.25C4.00736 3 3 4.00736 3 5.25V9.56802C3 10.1648 3.23705 10.7371 3.65901 11.159L13.2401 20.7401C13.9388 21.4388 15.0199 21.6117 15.8465 21.0705C17.9271 19.7084 19.7084 17.9271 21.0705 15.8465C21.6117 15.0199 21.4388 13.9388 20.7401 13.2401L11.159 3.65901C10.7371 3.23705 10.1648 3 9.56802 3Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M6 6H6.0075V6.0075H6V6Z",
        },
        id: "n2",
        tag: "path",
      },
    ],
  },
});
