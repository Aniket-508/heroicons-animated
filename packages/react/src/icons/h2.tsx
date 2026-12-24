"use client";

// Generated from icons/h2.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type H2IconHandle = AnimatedIconHandle;

export const H2Icon = createIcon("H2Icon", {
  controls: ["c0"],
  name: "h2",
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
          d: "M2.243 4.492v7.5m0 0v7.502m0-7.501h10.5m0-7.5v7.5m0 0v7.501",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M21.75 19.5H16.5v-1.609a2.25 2.25 0 0 1 1.244-2.012l2.89-1.445c.651-.326 1.116-.955 1.116-1.683 0-.498-.04-.987-.118-1.463-.135-.825-.835-1.422-1.668-1.489a15.202 15.202 0 0 0-3.464.12",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originY: "12px",
          },
          variants: {
            normal: {
              scale: 1,
              transition: {
                type: "spring",
                stiffness: 500,
                damping: 25,
              },
            },
            animate: {
              scale: 0.9,
              transition: {
                type: "spring",
                stiffness: 400,
                damping: 15,
              },
            },
          },
        },
      },
    ],
  },
});
