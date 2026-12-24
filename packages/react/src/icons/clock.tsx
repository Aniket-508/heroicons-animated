"use client";

// Generated from icons/clock.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ClockIconHandle = AnimatedIconHandle;

export const ClockIcon = createIcon("ClockIcon", {
  controls: ["c0"],
  name: "clock",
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
    mark: [12, 12],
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
          d: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.6,
            ease: [0.4, 0, 0.2, 1],
          },
          variants: {
            normal: {
              d: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
              rotate: 0,
              originX: "50%",
              originY: "50%",
            },
            animate: {
              rotate: 360,
              originX: "50%",
              originY: "50%",
            },
            waiting: {
              rotate: 0,
              originX: "50%",
              originY: "50%",
              d: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
            },
            working: {
              rotate: 360,
              originX: "50%",
              originY: "50%",
              d: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
              transition: {
                duration: 2,
                ease: "linear",
                repeat: Infinity,
              },
            },
            failed: {
              rotate: 0,
              originX: "50%",
              originY: "50%",
              d: "M21 12v0h0m0 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
            },
            done: {
              rotate: 0,
              originX: "50%",
              originY: "50%",
              d: "M21 12v0h0m0 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
            },
          },
        },
      },
    ],
  },
});
