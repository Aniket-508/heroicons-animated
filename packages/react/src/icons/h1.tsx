"use client";

// Generated from icons/h1.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type H1IconHandle = AnimatedIconHandle;

export const H1Icon = createIcon("H1Icon", {
  controls: ["c0"],
  name: "h1",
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
          d: "M17.244 10.868l2.25-1.5v10.126h-2.25m2.25 0h2.25",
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
              scale: 1.05,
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
