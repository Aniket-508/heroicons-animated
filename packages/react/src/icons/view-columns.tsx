"use client";

// Generated from icons/view-columns.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ViewColumnsIconHandle = AnimatedIconHandle;

export const ViewColumnsIcon = createIcon("ViewColumnsIcon", {
  controls: ["c0"],
  name: "view-columns",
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
          d: "M4.125 19.5h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M9 4.5v15",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              pathLength: 1,
              opacity: 1,
            },
            animate: {
              pathLength: [0, 1],
              opacity: [0, 1],
              transition: {
                delay: 0.2,
                duration: 0.3,
                ease: "linear",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M15 4.5v15",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              pathLength: 1,
              opacity: 1,
            },
            animate: {
              pathLength: [0, 1],
              opacity: [0, 1],
              transition: {
                delay: 0.35,
                duration: 0.3,
                ease: "linear",
              },
            },
          },
        },
      },
    ],
  },
});
