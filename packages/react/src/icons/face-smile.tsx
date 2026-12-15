"use client";

// Generated from icons/face-smile.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type FaceSmileIconHandle = AnimatedIconHandle;

export const FaceSmileIcon = createIcon("FaceSmileIcon", {
  controls: ["c0"],
  name: "face-smile",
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
          rotate: 0,
          transition: {
            duration: 0.3,
            ease: "easeOut",
          },
        },
        animate: {
          scale: [1, 1.15, 1.05, 1.1],
          rotate: [0, -3, 3, 0],
          transition: {
            duration: 0.8,
            times: [0, 0.3, 0.6, 1],
            ease: "easeInOut",
          },
        },
      },
    },
    children: [
      {
        attrs: {
          cx: "12",
          cy: "12",
          r: "9",
        },
        id: "n1",
        tag: "circle",
      },
      {
        attrs: {
          d: "M15.182 15.182C13.4246 16.9393 10.5754 16.9393 8.81802 15.182",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              d: "M15.182 15.182C13.4246 16.9393 10.5754 16.9393 8.81802 15.182",
              pathLength: 1,
              pathOffset: 0,
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
            animate: {
              d: ["M15.182 15.182C13.4246 16.9393 10.5754 16.9393 8.81802 15.182", "M14.5 14C13 15.5 11 15.5 9.5 14", "M15.182 15.182C13.4246 16.9393 10.5754 16.9393 8.81802 15.182"],
              pathLength: [0.3, 1, 1],
              pathOffset: [0, 0, 0],
              transition: {
                d: {
                  duration: 0.4,
                  ease: "easeOut",
                },
                pathLength: {
                  duration: 0.5,
                  times: [0, 0.5, 1],
                  ease: "easeInOut",
                },
                delay: 0.1,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M9.75 9.75C9.75 10.1642 9.58211 10.5 9.375 10.5C9.16789 10.5 9 10.1642 9 9.75C9 9.33579 9.16789 9 9.375 9C9.58211 9 9.75 9.33579 9.75 9.75Z",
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
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
            animate: {
              scale: [1, 1.5, 0.8, 1.2],
              opacity: [1, 1, 1, 1],
              transition: {
                duration: 0.5,
                times: [0, 0.3, 0.6, 1],
                ease: "easeInOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M15 9.75C15 10.1642 14.8321 10.5 14.625 10.5C14.4179 10.5 14.25 10.1642 14.25 9.75C14.25 9.33579 14.4179 9 14.625 9C14.8321 9 15 9.33579 15 9.75Z",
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
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
            animate: {
              scale: [1, 1.5, 0.8, 1.2],
              opacity: [1, 1, 1, 1],
              transition: {
                duration: 0.5,
                times: [0, 0.3, 0.6, 1],
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
