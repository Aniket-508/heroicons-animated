"use client";

// Generated from icons/wifi.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type WifiIconHandle = AnimatedIconHandle;

export const WifiIcon = createIcon("WifiIcon", {
  controls: ["c0"],
  name: "wifi",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        label: "animate",
      },
    ],
  ],
  states: {
    mark: [18.5, 18.75],
  },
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
          d: "M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M8.288 15.038a5.25 5.25 0 0 1 7.424 0",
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
            waiting: {
              opacity: 1,
              scale: 1,
            },
            working: {
              opacity: [1, 0.2, 1],
              scale: 1,
              transition: {
                duration: 1.2,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.2,
              },
            },
            failed: {
              opacity: 1,
              scale: 1,
            },
            done: {
              opacity: 1,
              scale: 1,
            },
          },
        },
      },
      {
        attrs: {
          d: "M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0",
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
            waiting: {
              opacity: 1,
              scale: 1,
            },
            working: {
              opacity: [1, 0.2, 1],
              scale: 1,
              transition: {
                duration: 1.2,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.4,
              },
            },
            failed: {
              opacity: 1,
              scale: 1,
            },
            done: {
              opacity: 1,
              scale: 1,
            },
          },
        },
      },
      {
        attrs: {
          d: "M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0",
        },
        id: "n4",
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
            waiting: {
              opacity: 1,
              scale: 1,
            },
            working: {
              opacity: [1, 0.2, 1],
              scale: 1,
              transition: {
                duration: 1.2,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.6000000000000001,
              },
            },
            failed: {
              opacity: 1,
              scale: 1,
            },
            done: {
              opacity: 1,
              scale: 1,
            },
          },
        },
      },
    ],
  },
});
