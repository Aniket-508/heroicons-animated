"use client";

// Generated from icons/divide.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type DivideIconHandle = AnimatedIconHandle;

export const DivideIcon = createIcon("DivideIcon", {
  controls: ["c0"],
  name: "divide",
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
          d: "M4.49902 11.9983H19.4987",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              scaleX: 1,
            },
            animate: {
              scaleX: [1, 1.1, 1],
              transition: {
                duration: 0.4,
                ease: "easeInOut",
              },
            },
          },
        },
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
              y: 0,
            },
            animate: {
              y: [0, -2, 0],
              transition: {
                duration: 0.4,
                ease: "easeInOut",
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M11.9992 5.24808H12.0067V5.25558H11.9992V5.24808Z",
            },
            id: "n3",
            tag: "path",
          },
          {
            attrs: {
              d: "M12.3742 5.24808C12.3742 5.45521 12.2063 5.62312 11.9992 5.62312C11.7921 5.62312 11.6242 5.45521 11.6242 5.24808C11.6242 5.04096 11.7921 4.87305 11.9992 4.87305C12.2063 4.87305 12.3742 5.04096 12.3742 5.24808Z",
            },
            id: "n4",
            tag: "path",
          },
        ],
      },
      {
        attrs: {},
        id: "n5",
        tag: "g",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              y: 0,
            },
            animate: {
              y: [0, 2, 0],
              transition: {
                duration: 0.4,
                ease: "easeInOut",
              },
            },
          },
        },
        children: [
          {
            attrs: {
              d: "M11.9998 18.7509H12.0073V18.7584H11.9998V18.7509Z",
            },
            id: "n6",
            tag: "path",
          },
          {
            attrs: {
              d: "M12.3748 18.7509C12.3748 18.9581 12.2069 19.126 11.9998 19.126C11.7927 19.126 11.6248 18.9581 11.6248 18.7509C11.6248 18.5438 11.7927 18.3759 11.9998 18.3759C12.2069 18.3759 12.3748 18.5438 12.3748 18.7509Z",
            },
            id: "n7",
            tag: "path",
          },
        ],
      },
    ],
  },
});
