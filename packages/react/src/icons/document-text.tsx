"use client";

// Generated from icons/document-text.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type DocumentTextIconHandle = AnimatedIconHandle;

export const DocumentTextIcon = createIcon("DocumentTextIcon", {
  controls: ["c0"],
  name: "document-text",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        targets: {
          n2: {
            pathLength: 0,
            opacity: 0,
            transition: {
              delay: 0,
              duration: 0.3,
            },
          },
          n3: {
            pathLength: 0,
            opacity: 0,
            transition: {
              delay: 0.1,
              duration: 0.3,
            },
          },
        },
      },
    ],
    [
      {
        controls: "c0",
        targets: {
          n2: {
            pathLength: 1,
            opacity: 1,
            transition: {
              delay: 0,
              duration: 0.3,
            },
          },
          n3: {
            pathLength: 1,
            opacity: 1,
            transition: {
              delay: 0.1,
              duration: 0.3,
            },
          },
        },
      },
    ],
  ],
  states: {
    mark: [12, 14.25],
  },
  stop: [
    [
      {
        controls: "c0",
        label: "visible",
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
          d: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M8.25 12.75h7.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            visible: {
              pathLength: 1,
              opacity: 1,
            },
            hidden: {
              pathLength: 0,
              opacity: 0,
            },
            normal: {
              pathLength: 1,
              opacity: 1,
            },
            waiting: {
              pathLength: 1,
              opacity: 1,
            },
            working: {
              opacity: 1,
              pathLength: [1, 0, 1],
              transition: {
                duration: 1.4,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0,
              },
            },
            failed: {
              pathLength: 1,
              opacity: 0,
            },
            done: {
              pathLength: 1,
              opacity: 0,
            },
          },
        },
      },
      {
        attrs: {
          d: "M8.25 15.75H12",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            visible: {
              pathLength: 1,
              opacity: 1,
            },
            hidden: {
              pathLength: 0,
              opacity: 0,
            },
            normal: {
              pathLength: 1,
              opacity: 1,
            },
            waiting: {
              pathLength: 1,
              opacity: 1,
            },
            working: {
              opacity: 1,
              pathLength: [1, 0, 1],
              transition: {
                duration: 1.4,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.2,
              },
            },
            failed: {
              pathLength: 1,
              opacity: 0,
            },
            done: {
              pathLength: 1,
              opacity: 0,
            },
          },
        },
      },
    ],
  },
});
