"use client";

// Generated from icons/credit-card.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CreditCardIconHandle = AnimatedIconHandle;

export const CreditCardIcon = createIcon("CreditCardIcon", {
  controls: ["c0"],
  name: "credit-card",
  size: 28,
  start: [
    [
      {
        controls: "c0",
        targets: {
          n2: {
            pathLength: 0,
            opacity: 0,
            transition: {
              delay: 0,
              duration: 0.3,
            },
          },
          n3: {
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
          n2: {
            pathLength: 1,
            opacity: 1,
            transition: {
              delay: 0,
              duration: 0.3,
            },
          },
          n3: {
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
  states: {
    mark: [16.5, 14.25],
  },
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
          d: "M2.25 8.25h19.5M2.25 9h19.5M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z",
        },
        id: "n1",
        tag: "path",
      },
      {
        attrs: {
          d: "M5.25 14.25h6",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            visible: {
              pathLength: 1,
              opacity: 1,
            },
            hidden: {
              pathLength: 0,
              opacity: 0,
            },
            normal: {
              pathLength: 1,
              opacity: 1,
            },
            waiting: {
              pathLength: 1,
              opacity: 1,
            },
            working: {
              opacity: 1,
              pathLength: [1, 0, 1],
              transition: {
                duration: 1.4,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0,
              },
            },
            failed: {
              pathLength: 1,
              opacity: 1,
            },
            done: {
              pathLength: 1,
              opacity: 1,
            },
          },
        },
      },
      {
        attrs: {
          d: "M5.25 16.5h3",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            visible: {
              pathLength: 1,
              opacity: 1,
            },
            hidden: {
              pathLength: 0,
              opacity: 0,
            },
            normal: {
              pathLength: 1,
              opacity: 1,
            },
            waiting: {
              pathLength: 1,
              opacity: 1,
            },
            working: {
              opacity: 1,
              pathLength: [1, 0, 1],
              transition: {
                duration: 1.4,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.2,
              },
            },
            failed: {
              pathLength: 1,
              opacity: 1,
            },
            done: {
              pathLength: 1,
              opacity: 1,
            },
          },
        },
      },
    ],
  },
});
