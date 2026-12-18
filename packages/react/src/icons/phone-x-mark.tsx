"use client";

// Generated from icons/phone-x-mark.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type PhoneXMarkIconHandle = AnimatedIconHandle;

export const PhoneXMarkIcon = createIcon("PhoneXMarkIcon", {
  controls: ["c0"],
  name: "phone-x-mark",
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
          d: "M17.25 21.75c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 0 1 4.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 0 0-.38 1.21 12.035 12.035 0 0 0 7.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 0 1 1.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 0 1-2.25 2.25h-2.25Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M15.75 3.75L20.25 8.25",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              pathLength: 1,
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
            },
          },
        },
      },
      {
        attrs: {
          d: "M20.25 3.75L15.75 8.25",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            delay: 0.2,
          },
          variants: {
            normal: {
              opacity: 1,
              pathLength: 1,
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
            },
          },
        },
      },
    ],
  },
});
