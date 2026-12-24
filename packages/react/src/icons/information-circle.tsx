"use client";

// Generated from icons/information-circle.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type InformationCircleIconHandle = AnimatedIconHandle;

export const InformationCircleIcon = createIcon("InformationCircleIcon", {
  controls: ["c0"],
  name: "information-circle",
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
          d: "M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z",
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
          style: {
            originX: "50%",
            originY: "50%",
          },
          variants: {
            normal: {
              opacity: 1,
              scale: 1,
            },
            animate: {
              opacity: [1, 0.4, 1],
              scale: [1, 1.1, 1],
              transition: {
                duration: 0.8,
                repeat: Infinity,
                ease: "easeInOut",
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M11.25 11.25L11.2915 11.2293C11.8646 10.9427 12.5099 11.4603 12.3545 12.082L11.6455 14.918C11.4901 15.5397 12.1354 16.0573 12.7085 15.7707L12.75 15.75",
            },
            id: "n3",
            tag: "path",
          },
          {
            attrs: {
              d: "M12 8.25H12.0075V8.2575H12V8.25Z",
            },
            id: "n4",
            tag: "path",
          },
        ],
      },
    ],
  },
});
