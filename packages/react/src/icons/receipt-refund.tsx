"use client";

// Generated from icons/receipt-refund.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ReceiptRefundIconHandle = AnimatedIconHandle;

export const ReceiptRefundIcon = createIcon("ReceiptRefundIcon", {
  controls: ["c0"],
  name: "receipt-refund",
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
          d: "M19.5 4.75699V21.75L15.75 20.25L12 21.75L8.25 20.25L4.5 21.75V4.75699C4.5 3.649 5.30608 2.70014 6.40668 2.57241C8.24156 2.35947 10.108 2.25 12 2.25C13.892 2.25 15.7584 2.35947 17.5933 2.57241C18.6939 2.70014 19.5 3.649 19.5 4.75699Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {},
        id: "n2",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              x: 0,
              opacity: 1,
            },
            animate: {
              x: [4, 0],
              opacity: [0, 1],
              transition: {
                duration: 0.4,
                ease: "easeOut",
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M8.25 9.75H13.125C14.5747 9.75 15.75 10.9253 15.75 12.375C15.75 13.8247 14.5747 15 13.125 15H12",
            },
            id: "n3",
            tag: "path",
          },
          {
            attrs: {
              d: "M8.25 9.75L10.5 7.5M8.25 9.75L10.5 12",
            },
            id: "n4",
            tag: "path",
          },
        ],
      },
    ],
  },
});
