"use client";

// Generated from icons/bars-4.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type Bars4IconHandle = AnimatedIconHandle;

export const Bars4Icon = createIcon("Bars4Icon", {
  controls: ["c0"],
  name: "bars-4",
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
          d: "M3.75 5.25h16.5",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "center",
          },
          variants: {
            normal: {
              scaleX: 1,
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            },
            animate: {
              scaleX: [1, 0.6, 1],
              transition: {
                duration: 0.3,
                ease: "easeInOut",
                delay: 0,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M3.75 9.75h16.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "center",
          },
          variants: {
            normal: {
              scaleX: 1,
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            },
            animate: {
              scaleX: [1, 0.6, 1],
              transition: {
                duration: 0.3,
                ease: "easeInOut",
                delay: 0.1,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M3.75 14.25h16.5",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "center",
          },
          variants: {
            normal: {
              scaleX: 1,
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            },
            animate: {
              scaleX: [1, 0.6, 1],
              transition: {
                duration: 0.3,
                ease: "easeInOut",
                delay: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M3.75 18.75h16.5",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "center",
          },
          variants: {
            normal: {
              scaleX: 1,
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            },
            animate: {
              scaleX: [1, 0.6, 1],
              transition: {
                duration: 0.3,
                ease: "easeInOut",
                delay: 0.3,
              },
            },
          },
        },
      },
    ],
  },
});
