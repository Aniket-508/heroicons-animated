"use client";

// Generated from icons/shopping-cart.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ShoppingCartIconHandle = AnimatedIconHandle;

export const ShoppingCartIcon = createIcon("ShoppingCartIcon", {
  controls: ["c0"],
  name: "shopping-cart",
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
    motion: {
      controls: "c0",
      transition: {
        duration: 0.2,
      },
      variants: {
        normal: {
          scale: 1,
        },
        animate: {
          scale: 1.1,
          y: [0, -5, 0],
          transition: {
            duration: 0.3,
            ease: "easeInOut",
            y: {
              repeat: 1,
              delay: 0.1,
              duration: 0.4,
            },
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
