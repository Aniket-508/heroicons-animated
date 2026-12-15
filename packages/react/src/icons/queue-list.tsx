"use client";

// Generated from icons/queue-list.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type QueueListIconHandle = AnimatedIconHandle;

export const QueueListIcon = createIcon("QueueListIcon", {
  controls: ["c0"],
  name: "queue-list",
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
          d: "M5.625 4.5H18.375C19.4105 4.5 20.25 5.33947 20.25 6.375C20.25 7.41053 19.4105 8.25 18.375 8.25H5.625C4.58947 8.25 3.75 7.41053 3.75 6.375C3.75 5.33947 4.58947 4.5 5.625 4.5Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M3.75 19.5H20.25",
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
                duration: 0.2,
                ease: "easeOut",
                delay: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M3.75 15.75H20.25",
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
                duration: 0.2,
                ease: "easeOut",
                delay: 0.25,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M3.75 12H20.25",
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
                duration: 0.2,
                ease: "easeOut",
                delay: 0.1,
              },
            },
          },
        },
      },
    ],
  },
});
