"use client";

// Generated from icons/rss.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type RssIconHandle = AnimatedIconHandle;

export const RssIcon = createIcon("RssIcon", {
  controls: ["c0"],
  name: "rss",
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
          d: "M6 18.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M12.75 19.5v-.75a7.5 7.5 0 0 0-7.5-7.5H4.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              scale: 1,
            },
            animate: {
              opacity: 0,
              scale: 0,
              transition: {
                opacity: {
                  duration: 0.2,
                  ease: "easeInOut",
                  repeat: 1,
                  repeatType: "reverse",
                  repeatDelay: 0.2,
                  delay: 0,
                },
                scale: {
                  duration: 0.2,
                  ease: "easeInOut",
                  repeat: 1,
                  repeatType: "reverse",
                  repeatDelay: 0.2,
                  delay: 0,
                },
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M4.5 4.5h.75c7.87 0 14.25 6.38 14.25 14.25v.75",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
              scale: 1,
            },
            animate: {
              opacity: 0,
              scale: 0,
              transition: {
                opacity: {
                  duration: 0.2,
                  ease: "easeInOut",
                  repeat: 1,
                  repeatType: "reverse",
                  repeatDelay: 0.2,
                  delay: 0.2,
                },
                scale: {
                  duration: 0.2,
                  ease: "easeInOut",
                  repeat: 1,
                  repeatType: "reverse",
                  repeatDelay: 0.2,
                  delay: 0.2,
                },
              },
            },
          },
        },
      },
    ],
  },
});
