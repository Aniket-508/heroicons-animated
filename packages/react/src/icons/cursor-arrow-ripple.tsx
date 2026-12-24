"use client";

// Generated from icons/cursor-arrow-ripple.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CursorArrowRippleIconHandle = AnimatedIconHandle;

export const CursorArrowRippleIcon = createIcon("CursorArrowRippleIcon", {
  controls: ["c0", "c1"],
  name: "cursor-arrow-ripple",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        label: "animate",
      },
      {
        controls: "c1",
        label: "ripple",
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
          d: "M6.16637 16.3336C2.94454 13.1118 2.94454 7.88819 6.16637 4.66637C9.38819 1.44454 14.6118 1.44454 17.8336 4.66637C19.4445 6.27724 20.25 8.38854 20.25 10.4999",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c1",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            ripple: {
              opacity: [0, 1],
              transition: {
                duration: 0.3,
                delay: 1.3,
                ease: "easeOut",
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M8.28769 14.2123C6.23744 12.1621 6.23744 8.83794 8.28769 6.78769C10.3379 4.73744 13.6621 4.73744 15.7123 6.78769C16.7374 7.8128 17.25 9.15637 17.25 10.4999",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c1",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            ripple: {
              opacity: [0, 1],
              transition: {
                duration: 0.3,
                delay: 1,
                ease: "easeOut",
              },
            },
          },
        },
      },
    ],
  },
});
