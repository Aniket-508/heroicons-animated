"use client";

// Generated from icons/book-open.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type BookOpenIconHandle = AnimatedIconHandle;

export const BookOpenIcon = createIcon("BookOpenIcon", {
  controls: ["c0"],
  name: "book-open",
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
        attrs: {},
        id: "n1",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originX: 1,
            originY: 0.5,
          },
          variants: {
            normal: {
              rotateY: 0,
            },
            animate: {
              rotateY: [0, 15, 0],
              transition: {
                duration: 0.5,
                ease: "easeInOut",
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M12 6.04168C10.4077 4.61656 8.30506 3.75 6 3.75C4.94809 3.75 3.93834 3.93046 3 4.26212V18.5121C3.93834 18.1805 4.94809 18 6 18C8.30506 18 10.4077 18.8666 12 20.2917",
            },
            id: "n2",
            tag: "path",
          },
        ],
      },
      {
        attrs: {},
        id: "n3",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originX: 0,
            originY: 0.5,
          },
          variants: {
            normal: {
              rotateY: 0,
            },
            animate: {
              rotateY: [0, -15, 0],
              transition: {
                duration: 0.5,
                ease: "easeInOut",
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M12 6.04168C13.5923 4.61656 15.6949 3.75 18 3.75C19.0519 3.75 20.0617 3.93046 21 4.26212V18.5121C20.0617 18.1805 19.0519 18 18 18C15.6949 18 13.5923 18.8666 12 20.2917",
            },
            id: "n4",
            tag: "path",
          },
        ],
      },
      {
        attrs: {
          d: "M12 6.04168V20.2917",
        },
        id: "n5",
        tag: "path",
      },
    ],
  },
});
