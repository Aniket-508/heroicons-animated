"use client";

// Generated from icons/magnifying-glass.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type MagnifyingGlassIconHandle = AnimatedIconHandle;

export const MagnifyingGlassIcon = createIcon("MagnifyingGlassIcon", {
  controls: ["c0"],
  name: "magnifying-glass",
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
    mark: [10.5, 10.5],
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
          x: 0,
          y: 0,
        },
        animate: {
          x: [0, 0, -3, 0],
          y: [0, -4, 0, 0],
          transition: {
            duration: 1,
            bounce: 0.3,
          },
        },
        waiting: {
          x: 0,
          y: 0,
        },
        working: {
          x: [0, 1.5, 0, -1.5, 0],
          y: [0, 1.5, 3, 1.5, 0],
          transition: {
            duration: 1.4,
            ease: "linear",
            repeat: Infinity,
          },
        },
        failed: {
          x: 0,
          y: 0,
        },
        done: {
          x: 0,
          y: 0,
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M21 21L15.8033 15.8033M15.8033 15.8033C17.1605 14.4461 18 12.5711 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18C12.5711 18 14.4461 17.1605 15.8033 15.8033Z",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
