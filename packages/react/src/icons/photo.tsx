"use client";

// Generated from icons/photo.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type PhotoIconHandle = AnimatedIconHandle;

export const PhotoIcon = createIcon("PhotoIcon", {
  controls: ["c0"],
  name: "photo",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        label: "animate",
      },
    ],
  ],
  states: {
    mark: [18.25, 18.25],
    notched: ["n1"],
  },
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
    motion: {
      controls: "c0",
      initial: "normal",
      variants: {
        normal: {
          rotate: 0,
          scale: 1,
        },
        animate: {
          rotate: [0, -3, 3, -2, 2, 0],
          transition: {
            duration: 0.5,
            ease: "easeInOut",
          },
        },
        waiting: {
          rotate: 0,
          scale: 1,
        },
        working: {
          rotate: 0,
          scale: [1, 0.92, 1],
          transition: {
            duration: 1.2,
            ease: "easeInOut",
            repeat: Infinity,
          },
        },
        failed: {
          rotate: 0,
          scale: 1,
        },
        done: {
          rotate: 0,
          scale: 1,
        },
      },
    },
    children: [
      {
        attrs: {},
        id: "n1",
        tag: "g",
        children: [
          {
            attrs: {
              d: "M2.25 15.75L7.40901 10.591C8.28769 9.71231 9.71231 9.71231 10.591 10.591L15.75 15.75M14.25 14.25L15.659 12.841C16.5377 11.9623 17.9623 11.9623 18.841 12.841L21.75 15.75M3.75 19.5H20.25C21.0784 19.5 21.75 18.8284 21.75 18V6C21.75 5.17157 21.0784 4.5 20.25 4.5H3.75C2.92157 4.5 2.25 5.17157 2.25 6V18C2.25 18.8284 2.92157 19.5 3.75 19.5ZM14.25 8.25H14.2575V8.2575H14.25V8.25ZM14.625 8.25C14.625 8.45711 14.4571 8.625 14.25 8.625C14.0429 8.625 13.875 8.45711 13.875 8.25C13.875 8.04289 14.0429 7.875 14.25 7.875C14.4571 7.875 14.625 8.04289 14.625 8.25Z",
            },
            id: "n2",
            tag: "path",
          },
        ],
      },
    ],
  },
});
