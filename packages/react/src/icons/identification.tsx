"use client";

// Generated from icons/identification.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type IdentificationIconHandle = AnimatedIconHandle;

export const IdentificationIcon = createIcon("IdentificationIcon", {
  controls: ["c0"],
  name: "identification",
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
          d: "M4.5 19.5H19.5C20.7426 19.5 21.75 18.4926 21.75 17.25V6.75C21.75 5.50736 20.7426 4.5 19.5 4.5H4.5C3.25736 4.5 2.25 5.50736 2.25 6.75V17.25C2.25 18.4926 3.25736 19.5 4.5 19.5Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M15 9H18.75",
        },
        id: "n2",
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
                duration: 0.3,
                delay: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M15 12H18.75",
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
                duration: 0.3,
                delay: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M15 15H18.75",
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
                duration: 0.3,
                delay: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M10.5 9.375C10.5 10.4105 9.66053 11.25 8.625 11.25C7.58947 11.25 6.75 10.4105 6.75 9.375C6.75 8.33947 7.58947 7.5 8.625 7.5C9.66053 7.5 10.5 8.33947 10.5 9.375Z",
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
                duration: 0.3,
                delay: 0.1,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M11.7939 15.7114C10.8489 16.2147 9.77021 16.5 8.62484 16.5C7.47948 16.5 6.40074 16.2147 5.45581 15.7114C5.92986 14.4207 7.16983 13.5 8.62484 13.5C10.0799 13.5 11.3198 14.4207 11.7939 15.7114Z",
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
                duration: 0.3,
                delay: 0,
              },
            },
          },
        },
      },
    ],
  },
});
