"use client";

// Generated from icons/video-camera.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type VideoCameraIconHandle = AnimatedIconHandle;

export const VideoCameraIcon = createIcon("VideoCameraIcon", {
  controls: ["c0"],
  name: "video-camera",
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
          scale: [1, 1.05, 1],
          transition: {
            duration: 0.4,
            ease: "easeInOut",
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M15.75 10.5L20.4697 5.78033C20.9421 5.30786 21.75 5.64248 21.75 6.31066V17.6893C21.75 18.3575 20.9421 18.6921 20.4697 18.2197L15.75 13.5M4.5 18.75H13.5C14.7426 18.75 15.75 17.7426 15.75 16.5V7.5C15.75 6.25736 14.7426 5.25 13.5 5.25H4.5C3.25736 5.25 2.25 6.25736 2.25 7.5V16.5C2.25 17.7426 3.25736 18.75 4.5 18.75Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          cx: "5",
          cy: "7.5",
          fill: "red",
          r: "1",
          stroke: "none",
        },
        id: "n2",
        tag: "circle",
        motion: {
          initial: "normal",
          variants: {
            normal: {
              opacity: 0,
            },
            animate: {
              opacity: [0, 1, 0, 1, 0],
              transition: {
                duration: 0.8,
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
