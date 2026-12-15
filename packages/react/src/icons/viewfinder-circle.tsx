"use client";

// Generated from icons/viewfinder-circle.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ViewfinderCircleIconHandle = AnimatedIconHandle;

export const ViewfinderCircleIcon = createIcon("ViewfinderCircleIcon", {
  controls: ["c0"],
  name: "viewfinder-circle",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        label: "animate",
      },
    ],
    [
      {
        controls: "c0",
        label: "normal",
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
          d: "M7.5 3.75H6C4.75736 3.75 3.75 4.75736 3.75 6V7.5",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 20,
              },
            },
            animate: {
              scale: 1.2,
              rotate: 45,
              opacity: 0,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 20,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M16.5 3.75H18C19.2426 3.75 20.25 4.75736 20.25 6V7.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 20,
              },
            },
            animate: {
              scale: 1.2,
              rotate: 45,
              opacity: 0,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 20,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M20.25 16.5V18C20.25 19.2426 19.2426 20.25 18 20.25H16.5",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 20,
              },
            },
            animate: {
              scale: 1.2,
              rotate: 45,
              opacity: 0,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 20,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M7.5 20.25H6C4.75736 20.25 3.75 19.2426 3.75 18V16.5",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 20,
              },
            },
            animate: {
              scale: 1.2,
              rotate: 45,
              opacity: 0,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 20,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z",
        },
        id: "n5",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
              transition: {
                duration: 0.3,
                delay: 0.1,
              },
            },
            animate: {
              scale: 0.8,
              opacity: 0,
              transition: {
                duration: 0.3,
                delay: 0.1,
              },
            },
          },
        },
      },
    ],
  },
});
