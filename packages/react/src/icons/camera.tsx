"use client";

// Generated from icons/camera.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CameraIconHandle = AnimatedIconHandle;

export const CameraIcon = createIcon("CameraIcon", {
  controls: ["c0"],
  name: "camera",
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
      variants: {
        normal: {
          scale: 1,
        },
        animate: {
          scale: [1, 0.95, 1],
          transition: {
            duration: 0.3,
            ease: "easeInOut",
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z",
        },
        id: "n2",
        tag: "path",
        motion: {
          style: {
            transformOrigin: "12px 12.75px",
          },
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [1, 1.1, 1],
              opacity: [1, 0.6, 1],
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
