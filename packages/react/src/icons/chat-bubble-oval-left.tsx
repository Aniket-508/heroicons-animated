"use client";

// Generated from icons/chat-bubble-oval-left.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ChatBubbleOvalLeftIconHandle = AnimatedIconHandle;

export const ChatBubbleOvalLeftIcon = createIcon("ChatBubbleOvalLeftIcon", {
  controls: ["c0"],
  name: "chat-bubble-oval-left",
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
      variants: {
        normal: {
          scale: 1,
          rotate: 0,
        },
        animate: {
          scale: 1.05,
          rotate: [0, -7, 7, 0],
          transition: {
            rotate: {
              duration: 0.5,
              ease: "easeInOut",
            },
            scale: {
              type: "spring",
              stiffness: 400,
              damping: 10,
            },
          },
        },
      },
    },
    children: [
      {
        attrs: {
          d: "M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z",
        },
        id: "n1",
        tag: "path",
      },
    ],
  },
});
