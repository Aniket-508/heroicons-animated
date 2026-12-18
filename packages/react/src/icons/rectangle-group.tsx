"use client";

// Generated from icons/rectangle-group.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type RectangleGroupIconHandle = AnimatedIconHandle;

export const RectangleGroupIcon = createIcon("RectangleGroupIcon", {
  controls: ["c0"],
  name: "rectangle-group",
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
          d: "M2.25 7.125C2.25 6.50368 2.75368 6 3.375 6H9.375C9.99632 6 10.5 6.50368 10.5 7.125V10.875C10.5 11.4963 9.99632 12 9.375 12H3.375C2.75368 12 2.25 11.4963 2.25 10.875V7.125Z",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [0.9, 1.05, 1],
              opacity: [0.5, 1, 1],
              transition: {
                delay: 0,
                duration: 0.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M14.25 8.625C14.25 8.00368 14.7537 7.5 15.375 7.5H20.625C21.2463 7.5 21.75 8.00368 21.75 8.625V16.875C21.75 17.4963 21.2463 18 20.625 18H15.375C14.7537 18 14.25 17.4963 14.25 16.875V8.625Z",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [0.9, 1.05, 1],
              opacity: [0.5, 1, 1],
              transition: {
                delay: 0.1,
                duration: 0.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M3.75 16.125C3.75 15.5037 4.25368 15 4.875 15H10.125C10.7463 15 11.25 15.5037 11.25 16.125V18.375C11.25 18.9963 10.7463 19.5 10.125 19.5H4.875C4.25368 19.5 3.75 18.9963 3.75 18.375V16.125Z",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [0.9, 1.05, 1],
              opacity: [0.5, 1, 1],
              transition: {
                delay: 0.2,
                duration: 0.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
    ],
  },
});
