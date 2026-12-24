"use client";

// Generated from icons/building-office.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type BuildingOfficeIconHandle = AnimatedIconHandle;

export const BuildingOfficeIcon = createIcon("BuildingOfficeIcon", {
  controls: ["c0"],
  name: "building-office",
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
          d: "M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M9 12.75h1.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                duration: 0.3,
                ease: "linear",
                delay: 0.1,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M13.5 12.75H15",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                duration: 0.3,
                ease: "linear",
                delay: 0.1,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M9 9.75h1.5",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                duration: 0.3,
                ease: "linear",
                delay: 0.25,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M13.5 9.75H15",
        },
        id: "n5",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                duration: 0.3,
                ease: "linear",
                delay: 0.25,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M9 6.75h1.5",
        },
        id: "n6",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                duration: 0.3,
                ease: "linear",
                delay: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M13.5 6.75H15",
        },
        id: "n7",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                duration: 0.3,
                ease: "linear",
                delay: 0.4,
              },
            },
          },
        },
      },
    ],
  },
});
