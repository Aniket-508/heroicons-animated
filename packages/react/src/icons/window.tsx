"use client";

// Generated from icons/window.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type WindowIconHandle = AnimatedIconHandle;

export const WindowIcon = createIcon("WindowIcon", {
  controls: ["c0"],
  name: "window",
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
          d: "M3 8.25V18C3 19.2426 4.00736 20.25 5.25 20.25H18.75C19.9926 20.25 21 19.2426 21 18V8.25M3 8.25V6C3 4.75736 4.00736 3.75 5.25 3.75H18.75C19.9926 3.75 21 4.75736 21 6V8.25M3 8.25H21",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M5.25 6H5.2575V6.0075H5.25V6Z",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [0, 1.3, 1],
              opacity: [0, 1, 1],
              transition: {
                delay: 0,
                duration: 0.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M7.5 6H7.5075V6.0075H7.5V6Z",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [0, 1.3, 1],
              opacity: [0, 1, 1],
              transition: {
                delay: 0.1,
                duration: 0.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M9.75 6H9.7575V6.0075H9.75V6Z",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [0, 1.3, 1],
              opacity: [0, 1, 1],
              transition: {
                delay: 0.2,
                duration: 0.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
    ],
  },
});
