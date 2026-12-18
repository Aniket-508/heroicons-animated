"use client";

// Generated from icons/battery-100.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type Battery100IconHandle = AnimatedIconHandle;

export const Battery100Icon = createIcon("Battery100Icon", {
  controls: ["c0"],
  name: "battery-100",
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
        tag: "defs",
        children: [
          {
            attrs: {
              id: ":id0:",
            },
            id: "n2",
            tag: "clipPath",
            children: [
              {
                attrs: {
                  height: "4.5",
                  x: "4.5",
                  y: "10.5",
                },
                id: "n3",
                tag: "rect",
                motion: {
                  controls: "c0",
                  initial: "normal",
                  variants: {
                    normal: {
                      width: 0,
                      transition: {
                        duration: 0.5,
                        ease: "easeOut",
                      },
                    },
                    animate: {
                      width: 13.5,
                      transition: {
                        duration: 0.5,
                        ease: "easeOut",
                      },
                    },
                  },
                },
              },
            ],
          },
        ],
      },
      {
        attrs: {
          d: "M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21",
        },
        id: "n4",
        tag: "path",
      },
      {
        attrs: {
          d: "M3.75 18h15A2.25 2.25 0 0 0 21 15.75v-6a2.25 2.25 0 0 0-2.25-2.25h-15A2.25 2.25 0 0 0 1.5 9.75v6A2.25 2.25 0 0 0 3.75 18Z",
        },
        id: "n5",
        tag: "path",
      },
      {
        attrs: {
          d: "M4.5 10.5H18V15H4.5v-4.5Z",
        },
        id: "n6",
        tag: "path",
      },
      {
        attrs: {
          "clip-path": "url(#:id0:)",
          d: "M4.5 10.5H18V15H4.5v-4.5Z",
          fill: "currentColor",
          stroke: "none",
        },
        id: "n7",
        tag: "path",
      },
    ],
  },
});
