"use client";

// Generated from icons/cake.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CakeIconHandle = AnimatedIconHandle;

export const CakeIcon = createIcon("CakeIcon", {
  controls: ["c0"],
  name: "cake",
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
          d: "M12 8.25c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513m3 3.879-1.5.75a3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0L3 16.5m15-3.379a48.474 48.474 0 0 0-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 0 1 3 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 0 1 6 13.12",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originY: 1,
          },
          variants: {
            normal: {
              translateY: 0,
              opacity: 1,
            },
            animate: {
              translateY: [8, -1, 0],
              opacity: [0, 1, 1],
              transition: {
                duration: 0.4,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {},
        id: "n2",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originY: 1,
          },
          variants: {
            normal: {
              scaleY: 1,
              opacity: 1,
            },
            animate: {
              scaleY: [0, 1.2, 1],
              opacity: [0, 1, 1],
              transition: {
                duration: 0.3,
                ease: "easeOut",
                delay: 0.3,
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M9 8.25v-1.5",
            },
            id: "n3",
            tag: "path",
          },
          {
            attrs: {
              d: "M12 8.25v-1.5",
            },
            id: "n4",
            tag: "path",
          },
          {
            attrs: {
              d: "M15 8.25v-1.5",
            },
            id: "n5",
            tag: "path",
          },
        ],
      },
      {
        attrs: {
          d: "M9.265 3.11a.375.375 0 1 1-.53 0L9 2.845l.265.265Z",
        },
        id: "n6",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originX: 0.375,
            originY: 0.5,
          },
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [0, 1.3, 1],
              opacity: [0, 1, 1],
              transition: {
                duration: 0.25,
                ease: "easeOut",
                delay: 0.5,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12.265 3.11a.375.375 0 1 1-.53 0L12 2.845l.265.265Z",
        },
        id: "n7",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originX: 0.5,
            originY: 0.5,
          },
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [0, 1.3, 1],
              opacity: [0, 1, 1],
              transition: {
                duration: 0.25,
                ease: "easeOut",
                delay: 0.65,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M15.265 3.11a.375.375 0 1 1-.53 0L15 2.845l.265.265Z",
        },
        id: "n8",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originX: 0.625,
            originY: 0.5,
          },
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [0, 1.3, 1],
              opacity: [0, 1, 1],
              transition: {
                duration: 0.25,
                ease: "easeOut",
                delay: 0.8,
              },
            },
          },
        },
      },
    ],
  },
});
