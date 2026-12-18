"use client";

// Generated from icons/chat-bubble-bottom-center-text.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ChatBubbleBottomCenterTextIconHandle = AnimatedIconHandle;

export const ChatBubbleBottomCenterTextIcon = createIcon("ChatBubbleBottomCenterTextIcon", {
  controls: ["c0"],
  name: "chat-bubble-bottom-center-text",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        targets: {
          n1: {
            pathLength: 0,
            opacity: 0,
            transition: {
              delay: 0,
              duration: 0.3,
            },
          },
          n2: {
            pathLength: 0,
            opacity: 0,
            transition: {
              delay: 0.1,
              duration: 0.3,
            },
          },
        },
      },
    ],
    [
      {
        controls: "c0",
        targets: {
          n1: {
            pathLength: 1,
            opacity: 1,
            transition: {
              delay: 0,
              duration: 0.3,
            },
          },
          n2: {
            pathLength: 1,
            opacity: 1,
            transition: {
              delay: 0.1,
              duration: 0.3,
            },
          },
        },
      },
    ],
  ],
  stop: [
    [
      {
        controls: "c0",
        label: "visible",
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
          d: "M7.5 8.25h9",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "visible",
          variants: {
            visible: {
              pathLength: 1,
              opacity: 1,
            },
            hidden: {
              pathLength: 0,
              opacity: 0,
            },
          },
        },
      },
      {
        attrs: {
          d: "M7.5 11.25H12",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "visible",
          variants: {
            visible: {
              pathLength: 1,
              opacity: 1,
            },
            hidden: {
              pathLength: 0,
              opacity: 0,
            },
          },
        },
      },
      {
        attrs: {
          d: "M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z",
        },
        id: "n3",
        tag: "path",
      },
    ],
  },
});
