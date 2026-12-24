"use client";

// Generated from icons/flag.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type FlagIconHandle = AnimatedIconHandle;

export const FlagIcon = createIcon("FlagIcon", {
  controls: ["c0"],
  name: "flag",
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
          d: "M3 3V4.5M3 21V15M3 15V4.5",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M3 15L5.77009 14.3075C7.85435 13.7864 10.0562 14.0281 11.9778 14.9889L12.0856 15.0428C13.9687 15.9844 16.1224 16.2359 18.1718 15.7537L21.2861 15.0209C21.097 13.2899 21 11.5313 21 9.75C21 7.98343 21.0954 6.23914 21.2814 4.52202L18.1718 5.25369C16.1224 5.73591 13.9687 5.48435 12.0856 4.54278L11.9778 4.48892C10.0562 3.52812 7.85435 3.28641 5.77009 3.80748L3 4.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            originX: 0,
            originY: 0.5,
          },
          variants: {
            normal: {
              skewX: 0,
            },
            animate: {
              skewX: [0, 3, -3, 2, -2, 0],
              transition: {
                duration: 0.6,
                ease: "easeInOut",
              },
            },
          },
        },
      },
    ],
  },
});
