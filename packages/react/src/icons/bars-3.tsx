"use client";

// Generated from icons/bars-3.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type Bars3IconHandle = AnimatedIconHandle;

export const Bars3Icon = createIcon("Bars3Icon", {
  controls: ["c0"],
  name: "bars-3",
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
          d: "M3.75 6.75h16.5",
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
          d: "M3.75 12h16.5",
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
          d: "M3.75 17.25h16.5",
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
    ],
  },
});
