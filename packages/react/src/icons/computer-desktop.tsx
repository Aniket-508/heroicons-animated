"use client";

// Generated from icons/computer-desktop.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ComputerDesktopIconHandle = AnimatedIconHandle;

export const ComputerDesktopIcon = createIcon("ComputerDesktopIcon", {
  controls: ["c0"],
  name: "computer-desktop",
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
          d: "M21 5.25V12C21 13.2426 19.9926 14.25 18.75 14.25H5.25C4.00736 14.25 3 13.2426 3 12V5.25C3 4.00736 4.00736 3 5.25 3H18.75C19.9926 3 21 4.00736 21 5.25Z",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              fillOpacity: 0,
              fill: "currentColor",
            },
            animate: {
              fillOpacity: [0, 1, 0, 1, 0],
              transition: {
                duration: 0.6,
                ease: "easeInOut",
                times: [0, 0.25, 0.5, 0.75, 1],
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M9 17.25V18.2574C9 19.053 8.68393 19.8161 8.12132 20.3787L7.5 21H16.5L15.8787 20.3787C15.3161 19.8161 15 19.053 15 18.2574V17.25M21 5.25V15C21 16.2426 19.9926 17.25 18.75 17.25H5.25C4.00736 17.25 3 16.2426 3 15V5.25M21 5.25C21 4.00736 19.9926 3 18.75 3H5.25C4.00736 3 3 4.00736 3 5.25M21 5.25V12C21 13.2426 19.9926 14.25 18.75 14.25H5.25C4.00736 14.25 3 13.2426 3 12V5.25",
        },
        id: "n2",
        tag: "path",
      },
    ],
  },
});
