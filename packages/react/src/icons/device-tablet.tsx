"use client";

// Generated from icons/device-tablet.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type DeviceTabletIconHandle = AnimatedIconHandle;

export const DeviceTabletIcon = createIcon("DeviceTabletIcon", {
  controls: ["c0"],
  name: "device-tablet",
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
      initial: "normal",
      variants: {
        normal: {
          rotate: 0,
        },
        animate: {
          rotate: [0, -3, 3, -3, 3, -2, 2, 0],
          transition: {
            duration: 0.5,
            ease: "easeInOut",
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M10.5 19.5H13.5M6.75 21.75H17.25C18.4926 21.75 19.5 20.7426 19.5 19.5V4.5C19.5 3.25736 18.4926 2.25 17.25 2.25H6.75C5.50736 2.25 4.5 3.25736 4.5 4.5V19.5C4.5 20.7426 5.50736 21.75 6.75 21.75Z",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
