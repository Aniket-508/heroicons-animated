"use client";

// Generated from icons/user-plus.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type UserPlusIconHandle = AnimatedIconHandle;

export const UserPlusIcon = createIcon("UserPlusIcon", {
  controls: ["c0"],
  name: "user-plus",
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
          d: "M13.75 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M18 7.5v6",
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
              pathLength: [0, 1],
              transition: {
                delay: 0.3,
                duration: 0.2,
                opacity: {
                  duration: 0.1,
                  delay: 0.3,
                },
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M15 10.5h6",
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
              pathLength: [0, 1],
              transition: {
                delay: 0.6,
                duration: 0.2,
                opacity: {
                  duration: 0.1,
                  delay: 0.6,
                },
              },
            },
          },
        },
      },
    ],
  },
});
