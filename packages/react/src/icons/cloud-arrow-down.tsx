"use client";

// Generated from icons/cloud-arrow-down.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CloudArrowDownIconHandle = AnimatedIconHandle;

export const CloudArrowDownIcon = createIcon("CloudArrowDownIcon", {
  controls: ["c0"],
  name: "cloud-arrow-down",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        label: "animate",
      },
    ],
  ],
  states: {
    mark: [12, 13.5],
  },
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
          d: "M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M12 9.75v6.75m0 0-3-3m3 3 3-3",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              translateY: 0,
            },
            animate: {
              translateY: [0, 2, 0],
              transition: {
                duration: 0.5,
                times: [0, 0.4, 1],
              },
            },
            waiting: {
              opacity: 1,
              translateY: 0,
            },
            working: {
              opacity: [1, 0, 0, 1],
              translateY: [0, 3, -3, 0],
              transition: {
                duration: 1.1,
                times: [0, 0.45, 0.46, 1],
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              opacity: 0,
              translateY: 0,
            },
            done: {
              opacity: 0,
              translateY: 3,
            },
          },
        },
      },
    ],
  },
});
