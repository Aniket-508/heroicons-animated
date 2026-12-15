"use client";

// Generated from icons/academic-cap.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type AcademicCapIconHandle = AnimatedIconHandle;

export const AcademicCapIcon = createIcon("AcademicCapIcon", {
  controls: ["c0"],
  name: "academic-cap",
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
        attrs: {},
        id: "n1",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "center center",
          },
          variants: {
            normal: {
              y: 0,
              rotate: 0,
            },
            animate: {
              y: [0, -3, 0],
              rotate: [0, -5, 5, 0],
              transition: {
                duration: 0.5,
                ease: "easeInOut",
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342",
            },
            id: "n2",
            tag: "path",
          },
        ],
      },
      {
        attrs: {},
        id: "n3",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "6.75px 14.25px",
          },
          variants: {
            normal: {
              rotate: 0,
            },
            animate: {
              rotate: [0, 10, -10, 5, 0],
              transition: {
                duration: 0.6,
                ease: "easeInOut",
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5",
            },
            id: "n4",
            tag: "path",
          },
        ],
      },
    ],
  },
});
