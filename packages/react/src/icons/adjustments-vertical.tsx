"use client";

// Generated from icons/adjustments-vertical.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type AdjustmentsVerticalIconHandle = AnimatedIconHandle;

export const AdjustmentsVerticalIcon = createIcon("AdjustmentsVerticalIcon", {
  controls: ["c0"],
  name: "adjustments-vertical",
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
          x1: "6",
          x2: "6",
          y1: "3.75",
          y2: "13.5",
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
              y2: 13.5,
            },
            animate: {
              y2: 10.5,
            },
          },
        },
      },
      {
        attrs: {
          x1: "6",
          x2: "6",
          y1: "16.5",
          y2: "20.25",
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
              y1: 16.5,
            },
            animate: {
              y1: 13.5,
            },
          },
        },
      },
      {
        attrs: {
          cx: "6",
          cy: "15",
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
              cy: 15,
            },
            animate: {
              cy: 12,
            },
          },
        },
      },
      {
        attrs: {
          x1: "12",
          x2: "12",
          y1: "3.75",
          y2: "7.5",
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
              y2: 7.5,
            },
            animate: {
              y2: 10.5,
            },
          },
        },
      },
      {
        attrs: {
          x1: "12",
          x2: "12",
          y1: "10.5",
          y2: "20.25",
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
              y1: 10.5,
            },
            animate: {
              y1: 13.5,
            },
          },
        },
      },
      {
        attrs: {
          cx: "12",
          cy: "9",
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
              cy: 9,
            },
            animate: {
              cy: 12,
            },
          },
        },
      },
      {
        attrs: {
          x1: "18",
          x2: "18",
          y1: "3.75",
          y2: "13.5",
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
              y2: 13.5,
            },
            animate: {
              y2: 10.5,
            },
          },
        },
      },
      {
        attrs: {
          x1: "18",
          x2: "18",
          y1: "16.5",
          y2: "20.25",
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
              y1: 16.5,
            },
            animate: {
              y1: 13.5,
            },
          },
        },
      },
      {
        attrs: {
          cx: "18",
          cy: "15",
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
              cy: 15,
            },
            animate: {
              cy: 12,
            },
          },
        },
      },
    ],
  },
});
