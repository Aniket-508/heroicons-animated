"use client";

// Generated from icons/ellipsis-horizontal.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type EllipsisHorizontalIconHandle = AnimatedIconHandle;

export const EllipsisHorizontalIcon = createIcon("EllipsisHorizontalIcon", {
  controls: ["c0"],
  name: "ellipsis-horizontal",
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
          d: "M6.75 12C6.75 12.4142 6.41421 12.75 6 12.75C5.58579 12.75 5.25 12.4142 5.25 12C5.25 11.5858 5.58579 11.25 6 11.25C6.41421 11.25 6.75 11.5858 6.75 12Z",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
            },
            animate: {
              scale: [1, 1.3, 1],
              transition: {
                duration: 0.4,
                delay: 0,
                ease: "easeInOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12.75 12C12.75 12.4142 12.4142 12.75 12 12.75C11.5858 12.75 11.25 12.4142 11.25 12C11.25 11.5858 11.5858 11.25 12 11.25C12.4142 11.25 12.75 11.5858 12.75 12Z",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
            },
            animate: {
              scale: [1, 1.3, 1],
              transition: {
                duration: 0.4,
                delay: 0.05,
                ease: "easeInOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M18.75 12C18.75 12.4142 18.4142 12.75 18 12.75C17.5858 12.75 17.25 12.4142 17.25 12C17.25 11.5858 17.5858 11.25 18 11.25C18.4142 11.25 18.75 11.5858 18.75 12Z",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
            },
            animate: {
              scale: [1, 1.3, 1],
              transition: {
                duration: 0.4,
                delay: 0.1,
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
