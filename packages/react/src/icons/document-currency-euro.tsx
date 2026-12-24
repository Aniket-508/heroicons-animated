"use client";

// Generated from icons/document-currency-euro.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type DocumentCurrencyEuroIconHandle = AnimatedIconHandle;

export const DocumentCurrencyEuroIcon = createIcon("DocumentCurrencyEuroIcon", {
  controls: ["c0"],
  name: "document-currency-euro",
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
          d: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M8.25 13.875h4.5m-4.5 2.25h4.5m2.121 1.527c-1.171 1.464-3.07 1.464-4.242 0-1.172-1.465-1.172-3.84 0-5.304 1.171-1.464 3.07-1.464 4.242 0",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              pathLength: 1,
              pathOffset: 0,
              transition: {
                duration: 0.4,
                opacity: {
                  duration: 0.1,
                },
              },
            },
            animate: {
              opacity: [0, 1],
              pathLength: [0, 1],
              pathOffset: [1, 0],
              transition: {
                duration: 0.6,
                ease: "linear",
                opacity: {
                  duration: 0.1,
                },
              },
            },
          },
        },
      },
    ],
  },
});
