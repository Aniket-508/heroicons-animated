"use client";

// Generated from icons/wallet.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type WalletIconHandle = AnimatedIconHandle;

export const WalletIcon = createIcon("WalletIcon", {
  controls: ["c0"],
  name: "wallet",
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
          d: "M21 12V18C21 19.2426 19.9926 20.25 18.75 20.25H5.25C4.00736 20.25 3 19.2426 3 18V12M21 12V9M3 12V9M21 12C21 10.7574 19.9926 9.75 18.75 9.75H15C15 11.4069 13.6569 12.75 12 12.75C10.3431 12.75 9 11.4069 9 9.75H5.25C4.00736 9.75 3 10.7574 3 12",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M21 9C21 7.75736 19.9926 6.75 18.75 6.75H5.25C4.00736 6.75 3 7.75736 3 9M21 9V6M3 9V6",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              y: 0,
            },
            animate: {
              opacity: [0, 1],
              y: [2, 0],
              transition: {
                duration: 0.4,
                delay: 0,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M21 9V6C21 4.75736 19.9926 3.75 18.75 3.75H5.25C4.00736 3.75 3 4.75736 3 6V9",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              y: 0,
            },
            animate: {
              opacity: [0, 1],
              y: [2, 0],
              transition: {
                duration: 0.4,
                delay: 0.15,
                ease: "easeOut",
              },
            },
          },
        },
      },
    ],
  },
});
