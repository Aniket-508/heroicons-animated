"use client";

// Generated from icons/document-arrow-down.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type DocumentArrowDownIconHandle = AnimatedIconHandle;

export const DocumentArrowDownIcon = createIcon("DocumentArrowDownIcon", {
  controls: ["c0"],
  name: "document-arrow-down",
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
          d: "M19.5 14.25V11.625C19.5 9.76104 17.989 8.25 16.125 8.25H14.625C14.0037 8.25 13.5 7.74632 13.5 7.125V5.625C13.5 3.76104 11.989 2.25 10.125 2.25H8.25M10.5 2.25H5.625C5.00368 2.25 4.5 2.75368 4.5 3.375V20.625C4.5 21.2463 5.00368 21.75 5.625 21.75H18.375C18.9963 21.75 19.5 21.2463 19.5 20.625V11.25C19.5 6.27944 15.4706 2.25 10.5 2.25Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M9 14.25L12 17.25M12 17.25L15 14.25M12 17.25L12 11.25",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              translateY: 0,
            },
            animate: {
              translateY: [0, 2, 0],
              transition: {
                duration: 0.5,
                times: [0, 0.4, 1],
              },
            },
          },
        },
      },
    ],
  },
});
