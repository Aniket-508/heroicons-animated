"use client";

// Generated from icons/shield-check.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ShieldCheckIconHandle = AnimatedIconHandle;

export const ShieldCheckIcon = createIcon("ShieldCheckIcon", {
  controls: ["c0"],
  name: "shield-check",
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
    mark: [12, 12.375],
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
          d: "M12 2.71411C9.8495 4.75073 6.94563 5.99986 3.75 5.99986C3.69922 5.99986 3.64852 5.99955 3.59789 5.99892C3.2099 7.17903 3 8.43995 3 9.74991C3 15.3414 6.82432 20.0397 12 21.3719C17.1757 20.0397 21 15.3414 21 9.74991C21 8.43995 20.7901 7.17903 20.4021 5.99892C20.3515 5.99955 20.3008 5.99986 20.25 5.99986C17.0544 5.99986 14.1505 4.75073 12 2.71411Z",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
            },
            waiting: {
              scale: 1,
            },
            working: {
              scale: [1, 0.9, 1],
              transition: {
                duration: 1.1,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scale: 1,
            },
            done: {
              scale: 1,
            },
          },
        },
      },
      {
        attrs: {
          d: "M9 12.7498L11.25 14.9998L15 9.74985",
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
              transition: {
                duration: 0.3,
              },
            },
            animate: {
              pathLength: [0, 1],
              opacity: [0, 1],
              transition: {
                pathLength: {
                  duration: 0.4,
                  ease: "easeInOut",
                },
                opacity: {
                  duration: 0.4,
                  ease: "easeInOut",
                },
              },
            },
            waiting: {
              pathLength: 1,
              opacity: 0,
            },
            working: {
              pathLength: 1,
              opacity: 0,
            },
            failed: {
              pathLength: 1,
              opacity: 0,
            },
            done: {
              pathLength: 1,
              opacity: 0,
            },
          },
        },
      },
    ],
  },
});
