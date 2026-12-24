"use client";

// Generated from icons/adjustments-horizontal.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type AdjustmentsHorizontalIconHandle = AnimatedIconHandle;

export const AdjustmentsHorizontalIcon = createIcon("AdjustmentsHorizontalIcon", {
  controls: ["c0"],
  name: "adjustments-horizontal",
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
          x1: "10.5",
          x2: "20.25",
          y1: "6",
          y2: "6",
        },
        id: "n1",
        tag: "line",
        motion: {
          controls: "c0",
          transition: {
            type: "spring",
            stiffness: 100,
            damping: 12,
            mass: 0.4,
          },
          variants: {
            normal: {
              x1: 10.5,
            },
            animate: {
              x1: 13.5,
            },
          },
        },
      },
      {
        attrs: {
          x1: "3.75",
          x2: "7.5",
          y1: "6",
          y2: "6",
        },
        id: "n2",
        tag: "line",
        motion: {
          controls: "c0",
          transition: {
            type: "spring",
            stiffness: 100,
            damping: 12,
            mass: 0.4,
          },
          variants: {
            normal: {
              x2: 7.5,
            },
            animate: {
              x2: 10.5,
            },
          },
        },
      },
      {
        attrs: {
          cx: "9",
          cy: "6",
          fill: "none",
          r: "1.5",
        },
        id: "n3",
        tag: "circle",
        motion: {
          controls: "c0",
          transition: {
            type: "spring",
            stiffness: 100,
            damping: 12,
            mass: 0.4,
          },
          variants: {
            normal: {
              cx: 9,
            },
            animate: {
              cx: 12,
            },
          },
        },
      },
      {
        attrs: {
          x1: "16.5",
          x2: "20.25",
          y1: "12",
          y2: "12",
        },
        id: "n4",
        tag: "line",
        motion: {
          controls: "c0",
          transition: {
            type: "spring",
            stiffness: 100,
            damping: 12,
            mass: 0.4,
          },
          variants: {
            normal: {
              x1: 16.5,
            },
            animate: {
              x1: 13.5,
            },
          },
        },
      },
      {
        attrs: {
          x1: "3.75",
          x2: "13.5",
          y1: "12",
          y2: "12",
        },
        id: "n5",
        tag: "line",
        motion: {
          controls: "c0",
          transition: {
            type: "spring",
            stiffness: 100,
            damping: 12,
            mass: 0.4,
          },
          variants: {
            normal: {
              x2: 13.5,
            },
            animate: {
              x2: 10.5,
            },
          },
        },
      },
      {
        attrs: {
          cx: "15",
          cy: "12",
          fill: "none",
          r: "1.5",
        },
        id: "n6",
        tag: "circle",
        motion: {
          controls: "c0",
          transition: {
            type: "spring",
            stiffness: 100,
            damping: 12,
            mass: 0.4,
          },
          variants: {
            normal: {
              cx: 15,
            },
            animate: {
              cx: 12,
            },
          },
        },
      },
      {
        attrs: {
          x1: "10.5",
          x2: "20.25",
          y1: "18",
          y2: "18",
        },
        id: "n7",
        tag: "line",
        motion: {
          controls: "c0",
          transition: {
            type: "spring",
            stiffness: 100,
            damping: 12,
            mass: 0.4,
          },
          variants: {
            normal: {
              x1: 10.5,
            },
            animate: {
              x1: 13.5,
            },
          },
        },
      },
      {
        attrs: {
          x1: "3.75",
          x2: "7.5",
          y1: "18",
          y2: "18",
        },
        id: "n8",
        tag: "line",
        motion: {
          controls: "c0",
          transition: {
            type: "spring",
            stiffness: 100,
            damping: 12,
            mass: 0.4,
          },
          variants: {
            normal: {
              x2: 7.5,
            },
            animate: {
              x2: 10.5,
            },
          },
        },
      },
      {
        attrs: {
          cx: "9",
          cy: "18",
          fill: "none",
          r: "1.5",
        },
        id: "n9",
        tag: "circle",
        motion: {
          controls: "c0",
          transition: {
            type: "spring",
            stiffness: 100,
            damping: 12,
            mass: 0.4,
          },
          variants: {
            normal: {
              cx: 9,
            },
            animate: {
              cx: 12,
            },
          },
        },
      },
    ],
  },
});
