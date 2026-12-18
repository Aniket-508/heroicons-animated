"use client";

// Generated from icons/ellipsis-vertical.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type EllipsisVerticalIconHandle = AnimatedIconHandle;

export const EllipsisVerticalIcon = createIcon("EllipsisVerticalIcon", {
  controls: ["c0"],
  name: "ellipsis-vertical",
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
          d: "M12 6.75C11.5858 6.75 11.25 6.41421 11.25 6C11.25 5.58579 11.5858 5.25 12 5.25C12.4142 5.25 12.75 5.58579 12.75 6C12.75 6.41421 12.4142 6.75 12 6.75Z",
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
          d: "M12 12.75C11.5858 12.75 11.25 12.4142 11.25 12C11.25 11.5858 11.5858 11.25 12 11.25C12.4142 11.25 12.75 11.5858 12.75 12C12.75 12.4142 12.4142 12.75 12 12.75Z",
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
          d: "M12 18.75C11.5858 18.75 11.25 18.4142 11.25 18C11.25 17.5858 11.5858 17.25 12 17.25C12.4142 17.25 12.75 17.5858 12.75 18C12.75 18.4142 12.4142 18.75 12 18.75Z",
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
