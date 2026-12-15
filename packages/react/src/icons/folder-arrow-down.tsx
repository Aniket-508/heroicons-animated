"use client";

// Generated from icons/folder-arrow-down.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type FolderArrowDownIconHandle = AnimatedIconHandle;

export const FolderArrowDownIcon = createIcon("FolderArrowDownIcon", {
  controls: ["c0"],
  name: "folder-arrow-down",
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
          d: "M13.0607 6.31066L10.9393 4.18934C10.658 3.90804 10.2765 3.75 9.87868 3.75H4.5C3.25736 3.75 2.25 4.75736 2.25 6V18C2.25 19.2426 3.25736 20.25 4.5 20.25H19.5C20.7426 20.25 21.75 19.2426 21.75 18V9C21.75 7.75736 20.7426 6.75 19.5 6.75H14.1213C13.7235 6.75 13.342 6.59197 13.0607 6.31066Z",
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
          transition: {
            times: [0, 0.4, 1],
            duration: 0.5,
          },
          variants: {
            normal: {
              y: 0,
            },
            animate: {
              y: [0, 2, 0],
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M9 13.5L12 16.5M12 16.5L15 13.5M12 16.5L12 10.5",
            },
            id: "n3",
            tag: "path",
          },
        ],
      },
    ],
  },
});
