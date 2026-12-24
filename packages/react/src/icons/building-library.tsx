"use client";

// Generated from icons/building-library.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type BuildingLibraryIconHandle = AnimatedIconHandle;

export const BuildingLibraryIcon = createIcon("BuildingLibraryIcon", {
  controls: ["c0"],
  name: "building-library",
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
          d: "M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M12 6.75h.008v.008H12V6.75Z",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [0, 1],
              transition: {
                delay: 0.1,
                duration: 0.1,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M8.25 12.75v8.25",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              pathLength: 1,
              opacity: 1,
            },
            animate: {
              pathLength: [0, 1],
              opacity: [0, 1],
              transition: {
                delay: 0.2,
                duration: 0.3,
                ease: "linear",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 12.75v8.25",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              pathLength: 1,
              opacity: 1,
            },
            animate: {
              pathLength: [0, 1],
              opacity: [0, 1],
              transition: {
                delay: 0.35,
                duration: 0.3,
                ease: "linear",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M15.75 12.75v8.25",
        },
        id: "n5",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              pathLength: 1,
              opacity: 1,
            },
            animate: {
              pathLength: [0, 1],
              opacity: [0, 1],
              transition: {
                delay: 0.5,
                duration: 0.3,
                ease: "linear",
              },
            },
          },
        },
      },
    ],
  },
});
