"use client";

// Generated from icons/chart-bar.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ChartBarIconHandle = AnimatedIconHandle;

export const ChartBarIcon = createIcon("ChartBarIcon", {
  controls: ["c0"],
  name: "chart-bar",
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
          d: "M3 13.125C3 12.5037 3.50368 12 4.125 12H6.375C6.99632 12 7.5 12.5037 7.5 13.125V19.875C7.5 20.4963 6.99632 21 6.375 21H4.125C3.50368 21 3 20.4963 3 19.875V13.125Z",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originX: "50%",
            originY: "100%",
          },
          variants: {
            normal: {
              scaleY: 1,
              opacity: 1,
            },
            animate: {
              scaleY: [0, 1.1, 1],
              opacity: [0, 1, 1],
              transition: {
                delay: 0,
                duration: 0.4,
                ease: "easeOut",
                opacity: {
                  duration: 0.1,
                  delay: 0,
                },
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M9.75 8.625C9.75 8.00368 10.2537 7.5 10.875 7.5H13.125C13.7463 7.5 14.25 8.00368 14.25 8.625V19.875C14.25 20.4963 13.7463 21 13.125 21H10.875C10.2537 21 9.75 20.4963 9.75 19.875V8.625Z",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originX: "50%",
            originY: "100%",
          },
          variants: {
            normal: {
              scaleY: 1,
              opacity: 1,
            },
            animate: {
              scaleY: [0, 1.1, 1],
              opacity: [0, 1, 1],
              transition: {
                delay: 0.1,
                duration: 0.4,
                ease: "easeOut",
                opacity: {
                  duration: 0.1,
                  delay: 0.1,
                },
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M16.5 4.125C16.5 3.50368 17.0037 3 17.625 3H19.875C20.4963 3 21 3.50368 21 4.125V19.875C21 20.4963 20.4963 21 19.875 21H17.625C17.0037 21 16.5 20.4963 16.5 19.875V4.125Z",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originX: "50%",
            originY: "100%",
          },
          variants: {
            normal: {
              scaleY: 1,
              opacity: 1,
            },
            animate: {
              scaleY: [0, 1.1, 1],
              opacity: [0, 1, 1],
              transition: {
                delay: 0.2,
                duration: 0.4,
                ease: "easeOut",
                opacity: {
                  duration: 0.1,
                  delay: 0.2,
                },
              },
            },
          },
        },
      },
    ],
  },
});
