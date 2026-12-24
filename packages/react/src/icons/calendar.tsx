"use client";

// Generated from icons/calendar.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CalendarIconHandle = AnimatedIconHandle;

export const CalendarIcon = createIcon("CalendarIcon", {
  controls: ["c0"],
  name: "calendar",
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
          scale: 1,
          y: 0,
        },
        animate: {
          scale: [1, 1.1, 1],
          y: [0, -1, 0],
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
          d: "M6.75 3V5.25M17.25 3V5.25M3 18.75V7.5C3 6.25736 4.00736 5.25 5.25 5.25H18.75C19.9926 5.25 21 6.25736 21 7.5V18.75M3 18.75C3 19.9926 4.00736 21 5.25 21H18.75C19.9926 21 21 19.9926 21 18.75M3 18.75V11.25C3 10.0074 4.00736 9 5.25 9H18.75C19.9926 9 21 10.0074 21 11.25V18.75",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
