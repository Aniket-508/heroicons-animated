"use client";

// Generated from icons/speaker-x-mark.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type SpeakerXMarkIconHandle = AnimatedIconHandle;

export const SpeakerXMarkIcon = createIcon("SpeakerXMarkIcon", {
  controls: ["c0"],
  name: "speaker-x-mark",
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
          d: "M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M17.25 9.75L21.75 14.25",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              pathLength: 1,
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
            },
          },
        },
      },
      {
        attrs: {
          d: "M21.75 9.75L17.25 14.25",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            delay: 0.2,
          },
          variants: {
            normal: {
              opacity: 1,
              pathLength: 1,
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
            },
          },
        },
      },
    ],
  },
});
