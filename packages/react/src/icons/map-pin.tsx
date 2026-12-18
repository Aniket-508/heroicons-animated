"use client";

// Generated from icons/map-pin.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type MapPinIconHandle = AnimatedIconHandle;

export const MapPinIcon = createIcon("MapPinIcon", {
  controls: ["c0"],
  name: "map-pin",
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
    motion: {
      controls: "c0",
      initial: "normal",
      variants: {
        normal: {
          y: 0,
        },
        animate: {
          y: [0, -4, 0],
          transition: {
            duration: 0.4,
            ease: "easeOut",
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M15 10.5C15 12.1569 13.6569 13.5 12 13.5C10.3431 13.5 9 12.1569 9 10.5C9 8.84315 10.3431 7.5 12 7.5C13.6569 7.5 15 8.84315 15 10.5Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M19.5 10.5C19.5 17.6421 12 21.75 12 21.75C12 21.75 4.5 17.6421 4.5 10.5C4.5 6.35786 7.85786 3 12 3C16.1421 3 19.5 6.35786 19.5 10.5Z",
        },
        id: "n2",
        tag: "path",
      },
    ],
  },
});
