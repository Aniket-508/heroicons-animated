"use client";

// Generated from icons/server.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ServerIconHandle = AnimatedIconHandle;

export const ServerIcon = createIcon("ServerIcon", {
  controls: ["c0"],
  name: "server",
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
    motion: {
      controls: "c0",
      initial: "normal",
      variants: {
        normal: {
          y: 0,
        },
        animate: {
          y: [0, -2, 0],
          transition: {
            duration: 0.4,
            ease: "easeInOut",
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M21.75 17.25v-.228a4.5 4.5 0 0 0-.12-1.03l-2.268-9.64a3.375 3.375 0 0 0-3.285-2.602H7.923a3.375 3.375 0 0 0-3.285 2.602l-2.268 9.64a4.5 4.5 0 0 0-.12 1.03v.228m19.5 0a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3m19.5 0a3 3 0 0 0-3-3H5.25a3 3 0 0 0-3 3",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M18.75 17.25h.008v.008h-.008v-.008Zm-3 0h.008v.008h-.008v-.008Z",
        },
        id: "n2",
        tag: "path",
        motion: {
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [1, 0.4, 1, 0.4, 1],
              transition: {
                duration: 0.6,
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
