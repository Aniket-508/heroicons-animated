"use client";

// Generated from icons/newspaper.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type NewspaperIconHandle = AnimatedIconHandle;

export const NewspaperIcon = createIcon("NewspaperIcon", {
  controls: ["c0"],
  name: "newspaper",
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
          d: "M16.5 7.5h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M6 7.5h3v3H6v-3Z",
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
                duration: 0.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 7.5h1.5",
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
                duration: 0.2,
                delay: 0.2,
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
      {
        attrs: {
          d: "M12 10.5h1.5",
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
                duration: 0.2,
                delay: 0.3,
                ease: "easeOut",
                opacity: {
                  duration: 0.1,
                  delay: 0.3,
                },
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M6 13.5h7.5",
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
                duration: 0.2,
                delay: 0.4,
                ease: "easeOut",
                opacity: {
                  duration: 0.1,
                  delay: 0.4,
                },
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M6 16.5h7.5",
        },
        id: "n6",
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
                duration: 0.2,
                delay: 0.5,
                ease: "easeOut",
                opacity: {
                  duration: 0.1,
                  delay: 0.5,
                },
              },
            },
          },
        },
      },
    ],
  },
});
