"use client";

// Generated from icons/lock-closed.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type LockClosedIconHandle = AnimatedIconHandle;

export const LockClosedIcon = createIcon("LockClosedIcon", {
  controls: ["c0"],
  name: "lock-closed",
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
    mark: [12, 16.125],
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
    motion: {
      controls: "c0",
      initial: "normal",
      variants: {
        normal: {
          rotate: 0,
          scale: 1,
        },
        animate: {
          rotate: [-3, 2, -2, 1, 0],
          scale: [1, 1.02, 0.98, 1],
          transition: {
            duration: 0.5,
            ease: "easeInOut",
          },
        },
        waiting: {
          rotate: 0,
          scale: 1,
        },
        working: {
          rotate: 0,
          scale: 1,
        },
        failed: {
          rotate: 0,
          scale: 1,
        },
        done: {
          rotate: 0,
          scale: 1,
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M16.5 10.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              d: "M16.5 10.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5",
              y: 0,
            },
            animate: {
              y: [0, -1, 0],
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            },
            waiting: {
              d: "M16.5 10.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5",
              y: 0,
            },
            working: {
              d: "M16.5 10.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5",
              y: [0, -1.5, 0, -1.5, 0],
              transition: {
                duration: 0.7,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: 0.5,
              },
            },
            failed: {
              d: "M16.5 10.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5",
              y: 0,
            },
            done: {
              d: "M16.5 7.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5",
              y: 0,
            },
          },
        },
      },
      {
        attrs: {
          d: "M6.75 21.75H17.25C18.4926 21.75 19.5 20.7426 19.5 19.5V12.75C19.5 11.5074 18.4926 10.5 17.25 10.5H6.75C5.50736 10.5 4.5 11.5074 4.5 12.75V19.5C4.5 20.7426 5.50736 21.75 6.75 21.75Z",
        },
        id: "n2",
        tag: "path",
      },
    ],
  },
});
