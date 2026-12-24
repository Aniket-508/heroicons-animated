"use client";

// Generated from icons/signal.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type SignalIconHandle = AnimatedIconHandle;

export const SignalIcon = createIcon("SignalIcon", {
  controls: ["c0"],
  name: "signal",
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
          d: "M12 12h.008v.008H12V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M9.348 14.652a3.75 3.75 0 0 1 0-5.304m5.304 0a3.75 3.75 0 0 1 0 5.304",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "12px 12px",
          },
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
          d: "M7.227 16.773a6.75 6.75 0 0 1 0-9.546m9.546 0a6.75 6.75 0 0 1 0 9.546",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "12px 12px",
          },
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
      {
        attrs: {
          d: "M5.106 18.894c-3.808-3.807-3.808-9.98 0-13.788m13.788 0c3.808 3.807 3.808 9.98 0 13.788",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          style: {
            transformOrigin: "12px 12px",
          },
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
                  delay: 0.4,
                },
                scale: {
                  duration: 0.2,
                  ease: "easeInOut",
                  repeat: 1,
                  repeatType: "reverse",
                  repeatDelay: 0.2,
                  delay: 0.4,
                },
              },
            },
          },
        },
      },
    ],
  },
});
