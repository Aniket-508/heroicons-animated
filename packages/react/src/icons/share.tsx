"use client";

// Generated from icons/share.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ShareIconHandle = AnimatedIconHandle;

export const ShareIcon = createIcon("ShareIcon", {
  controls: ["c0"],
  name: "share",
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
          d: "M7.21721 10.9071C7.39737 11.2307 7.5 11.6034 7.5 12C7.5 12.3966 7.39737 12.7693 7.21721 13.0929M7.21721 10.9071L16.7828 5.5929M7.21721 13.0929L16.7828 18.4071",
        },
        id: "n1",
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
                duration: 0.4,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          cx: "5.25",
          cy: "12",
          r: "2.25",
        },
        id: "n2",
        tag: "circle",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
            },
            animate: {
              scale: [1, 1.3, 1],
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
          cx: "18.75",
          cy: "4.5",
          r: "2.25",
        },
        id: "n3",
        tag: "circle",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
            },
            animate: {
              scale: [1, 1.3, 1],
              transition: {
                delay: 0.15,
                duration: 0.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          cx: "18.75",
          cy: "19.5",
          r: "2.25",
        },
        id: "n4",
        tag: "circle",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scale: 1,
            },
            animate: {
              scale: [1, 1.3, 1],
              transition: {
                delay: 0.3,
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
