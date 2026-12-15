"use client";

// Generated from icons/cursor-arrow-rays.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CursorArrowRaysIconHandle = AnimatedIconHandle;

export const CursorArrowRaysIcon = createIcon("CursorArrowRaysIcon", {
  controls: ["c0", "c1"],
  name: "cursor-arrow-rays",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        label: "animate",
      },
      {
        controls: "c1",
        transition: {
          delay: 1.3,
        },
        label: "spread",
      },
    ],
  ],
  stop: [
    [
      {
        controls: "c0",
        label: "normal",
      },
      {
        controls: "c1",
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
          d: "M15.0423 21.6718L13.6835 16.6007M13.6835 16.6007L11.1741 18.826L11.7425 9.35623L16.9697 17.2731L13.6835 16.6007Z",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              x: 0,
              y: 0,
            },
            animate: {
              x: [0, 0, -3, 0],
              y: [0, -4, 0, 0],
              transition: {
                duration: 1,
                bounce: 0.3,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 2.25V4.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c1",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              x: 0,
              y: 0,
            },
            spread: {
              opacity: [0, 1, 0, 0, 0, 0, 1],
              x: [0, 0, 0, 0],
              y: [0, -2, 0, 0],
              transition: {
                type: "spring",
                stiffness: 70,
                damping: 10,
                mass: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M17.8336 4.66637L16.2426 6.25736",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c1",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              x: 0,
              y: 0,
            },
            spread: {
              opacity: [0, 1, 0, 0, 0, 0, 1],
              x: [0, 2, 0, 0],
              y: [0, -2, 0, 0],
              transition: {
                type: "spring",
                stiffness: 70,
                damping: 10,
                mass: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M20.25 10.5H18",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c1",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              x: 0,
              y: 0,
            },
            spread: {
              opacity: [0, 1, 0, 0, 0, 0, 1],
              x: [0, 2, 0, 0],
              y: [0, 0, 0, 0],
              transition: {
                type: "spring",
                stiffness: 70,
                damping: 10,
                mass: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M7.75736 14.7426L6.16637 16.3336",
        },
        id: "n5",
        tag: "path",
        motion: {
          controls: "c1",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              x: 0,
              y: 0,
            },
            spread: {
              opacity: [0, 1, 0, 0, 0, 0, 1],
              x: [0, -2, 0, 0],
              y: [0, 2, 0, 0],
              transition: {
                type: "spring",
                stiffness: 70,
                damping: 10,
                mass: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M6 10.5H3.75",
        },
        id: "n6",
        tag: "path",
        motion: {
          controls: "c1",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              x: 0,
              y: 0,
            },
            spread: {
              opacity: [0, 1, 0, 0, 0, 0, 1],
              x: [0, -2, 0, 0],
              y: [0, 0, 0, 0],
              transition: {
                type: "spring",
                stiffness: 70,
                damping: 10,
                mass: 0.4,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M7.75736 6.25736L6.16637 4.66637",
        },
        id: "n7",
        tag: "path",
        motion: {
          controls: "c1",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              x: 0,
              y: 0,
            },
            spread: {
              opacity: [0, 1, 0, 0, 0, 0, 1],
              x: [0, -2, 0, 0],
              y: [0, -2, 0, 0],
              transition: {
                type: "spring",
                stiffness: 70,
                damping: 10,
                mass: 0.4,
              },
            },
          },
        },
      },
    ],
  },
});
