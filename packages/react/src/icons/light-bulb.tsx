"use client";

// Generated from icons/light-bulb.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type LightBulbIconHandle = AnimatedIconHandle;

export const LightBulbIcon = createIcon("LightBulbIcon", {
  controls: ["c0"],
  name: "light-bulb",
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
          d: "M14.25 18V17.8083C14.25 16.8254 14.9083 15.985 15.7585 15.4917C17.9955 14.1938 19.5 11.7726 19.5 9C19.5 4.85786 16.1421 1.5 12 1.5C7.85786 1.5 4.5 4.85786 4.5 9C4.5 11.7726 6.00446 14.1938 8.24155 15.4917C9.09173 15.985 9.75 16.8254 9.75 17.8083V18",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              fillOpacity: 0,
              fill: "currentColor",
            },
            animate: {
              fillOpacity: [0, 1, 0, 1, 0],
              transition: {
                duration: 0.6,
                ease: "easeInOut",
                times: [0, 0.25, 0.5, 0.75, 1],
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 18V12.75M12 12.75C12.5179 12.75 13.0206 12.6844 13.5 12.561M12 12.75C11.4821 12.75 10.9794 12.6844 10.5 12.561",
        },
        id: "n2",
        tag: "path",
      },
      {
        attrs: {
          d: "M14.25 20.0394C13.5212 20.1777 12.769 20.25 12 20.25C11.231 20.25 10.4788 20.1777 9.75 20.0394",
        },
        id: "n3",
        tag: "path",
      },
      {
        attrs: {
          d: "M13.5 22.422C13.007 22.4736 12.5066 22.5 12 22.5C11.4934 22.5 10.993 22.4736 10.5 22.422",
        },
        id: "n4",
        tag: "path",
      },
    ],
  },
});
