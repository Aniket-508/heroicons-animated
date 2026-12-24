"use client";

// Generated from icons/chat-bubble-oval-left-ellipsis.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ChatBubbleOvalLeftEllipsisIconHandle = AnimatedIconHandle;

export const ChatBubbleOvalLeftEllipsisIcon = createIcon("ChatBubbleOvalLeftEllipsisIcon", {
  controls: ["c0"],
  name: "chat-bubble-oval-left-ellipsis",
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
          d: "M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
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
          },
        },
      },
      {
        attrs: {
          d: "M12.75 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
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
          },
        },
      },
      {
        attrs: {
          d: "M16.875 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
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
          },
        },
      },
      {
        attrs: {
          d: "M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z",
        },
        id: "n4",
        tag: "path",
      },
    ],
  },
});
