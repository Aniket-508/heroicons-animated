"use client";

// Generated from icons/sun.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type SunIconHandle = AnimatedIconHandle;

export const SunIcon = createIcon("SunIcon", {
  controls: ["c0"],
  name: "sun",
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
          cx: "12",
          cy: "12",
          r: "3.75",
        },
        id: "n1",
        tag: "circle",
      },
      {
        attrs: {
          d: "M12 3V5.25",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                delay: 0,
                duration: 0.3,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M18.364 5.63604L16.773 7.22703",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                delay: 0.1,
                duration: 0.3,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M21 12H18.75",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                delay: 0.2,
                duration: 0.3,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M18.364 18.364L16.773 16.773",
        },
        id: "n5",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                delay: 0.30000000000000004,
                duration: 0.3,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 18.75V21",
        },
        id: "n6",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                delay: 0.4,
                duration: 0.3,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M7.22703 16.773L5.63604 18.364",
        },
        id: "n7",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                delay: 0.5,
                duration: 0.3,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M5.25 12H3",
        },
        id: "n8",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                delay: 0.6000000000000001,
                duration: 0.3,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M7.22703 7.22703L5.63604 5.63604",
        },
        id: "n9",
        tag: "path",
        motion: {
          controls: "c0",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                delay: 0.7000000000000001,
                duration: 0.3,
              },
            },
          },
        },
      },
    ],
  },
});
