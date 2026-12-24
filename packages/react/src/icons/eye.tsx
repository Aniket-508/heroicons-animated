"use client";

// Generated from icons/eye.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type EyeIconHandle = AnimatedIconHandle;

export const EyeIcon = createIcon("EyeIcon", {
  controls: ["c0"],
  name: "eye",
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
          d: "M2.03555 12.3224C1.96647 12.1151 1.9664 11.8907 2.03536 11.6834C3.42372 7.50972 7.36079 4.5 12.0008 4.5C16.6387 4.5 20.5742 7.50692 21.9643 11.6776C22.0334 11.8849 22.0335 12.1093 21.9645 12.3166C20.5761 16.4903 16.6391 19.5 11.9991 19.5C7.36119 19.5 3.42564 16.4931 2.03555 12.3224Z",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          style: {
            originY: "50%",
          },
          transition: {
            duration: 0.4,
            ease: "easeInOut",
          },
          variants: {
            normal: {
              scaleY: 1,
              opacity: 1,
            },
            animate: {
              scaleY: [1, 0.1, 1],
              opacity: [1, 0.3, 1],
            },
          },
        },
      },
      {
        attrs: {
          d: "M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          style: {
            originX: "50%",
            originY: "50%",
          },
          transition: {
            duration: 0.4,
            ease: "easeInOut",
          },
          variants: {
            normal: {
              scale: 1,
              opacity: 1,
            },
            animate: {
              scale: [1, 0.3, 1],
              opacity: [1, 0.3, 1],
            },
          },
        },
      },
    ],
  },
});
