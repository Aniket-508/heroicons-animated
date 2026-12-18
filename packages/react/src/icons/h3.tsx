"use client";

// Generated from icons/h3.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type H3IconHandle = AnimatedIconHandle;

export const H3Icon = createIcon("H3Icon", {
  controls: ["c0"],
  name: "h3",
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
          d: "M2.243 4.493v7.5m0 0v7.502m0-7.501h10.5m0-7.5v7.5m0 0v7.501",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M20.905 14.626a4.52 4.52 0 0 1 .738 3.603c-.154.695-.794 1.143-1.504 1.208a15.194 15.194 0 0 1-3.639-.104m4.405-4.707a4.52 4.52 0 0 0 .738-3.603c-.154-.696-.794-1.144-1.504-1.209a15.19 15.19 0 0 0-3.639.104m4.405 4.708H18",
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
              scale: 0.75,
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
