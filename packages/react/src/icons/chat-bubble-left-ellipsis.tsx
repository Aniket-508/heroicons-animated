"use client";

// Generated from icons/chat-bubble-left-ellipsis.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ChatBubbleLeftEllipsisIconHandle = AnimatedIconHandle;

export const ChatBubbleLeftEllipsisIcon = createIcon("ChatBubbleLeftEllipsisIcon", {
  controls: ["c0"],
  name: "chat-bubble-left-ellipsis",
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
    mark: [12, 9.75],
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
          d: "M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [1, 0, 0, 1, 1, 0, 0, 1],
              transition: {
                opacity: {
                  times: [0, 0.1, 0.1, 0.2, 0.5, 0.6, 0.6, 0.7],
                  duration: 1.5,
                },
              },
            },
            waiting: {
              opacity: 1,
            },
            working: {
              opacity: [1, 0.2, 1],
              transition: {
                duration: 1,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0,
              },
            },
            failed: {
              opacity: 0,
            },
            done: {
              opacity: 0,
            },
          },
        },
      },
      {
        attrs: {
          d: "M12.75 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [1, 0, 0, 1, 1, 0, 0, 1],
              transition: {
                opacity: {
                  times: [0, 0.1, 0.2, 0.30000000000000004, 0.5, 0.6, 0.7, 0.7999999999999999],
                  duration: 1.5,
                },
              },
            },
            waiting: {
              opacity: 1,
            },
            working: {
              opacity: [1, 0.2, 1],
              transition: {
                duration: 1,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.2,
              },
            },
            failed: {
              opacity: 0,
            },
            done: {
              opacity: 0,
            },
          },
        },
      },
      {
        attrs: {
          d: "M16.875 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              opacity: 1,
            },
            animate: {
              opacity: [1, 0, 0, 1, 1, 0, 0, 1],
              transition: {
                opacity: {
                  times: [0, 0.1, 0.30000000000000004, 0.4, 0.5, 0.6, 0.8, 0.9],
                  duration: 1.5,
                },
              },
            },
            waiting: {
              opacity: 1,
            },
            working: {
              opacity: [1, 0.2, 1],
              transition: {
                duration: 1,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.4,
              },
            },
            failed: {
              opacity: 0,
            },
            done: {
              opacity: 0,
            },
          },
        },
      },
      {
        attrs: {
          d: "M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z",
        },
        id: "n4",
        tag: "path",
      },
    ],
  },
});
