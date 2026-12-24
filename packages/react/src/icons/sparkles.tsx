"use client";

// Generated from icons/sparkles.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type SparklesIconHandle = AnimatedIconHandle;

export const SparklesIcon = createIcon("SparklesIcon", {
  controls: ["c0"],
  name: "sparkles",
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
    mark: [17.25, 18.5],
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
          d: "M9.8132 15.9038L9 18.75L8.1868 15.9038C7.75968 14.4089 6.59112 13.2403 5.09619 12.8132L2.25 12L5.09619 11.1868C6.59113 10.7597 7.75968 9.59112 8.1868 8.09619L9 5.25L9.8132 8.09619C10.2403 9.59113 11.4089 10.7597 12.9038 11.1868L15.75 12L12.9038 12.8132C11.4089 13.2403 10.2403 14.4089 9.8132 15.9038Z",
        },
        id: "n1",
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
              opacity: [1, 0.3, 1, 0.3, 1],
              scale: [1, 1.2, 1, 1.1, 1],
              transition: {
                duration: 1.5,
                times: [0, 0.2, 0.4, 0.6, 1],
                delay: 0,
                ease: "easeInOut",
              },
            },
            waiting: {
              opacity: 1,
              scale: 1,
            },
            working: {
              opacity: [1, 0.4, 1],
              scale: [1, 0.7, 1],
              transition: {
                duration: 1.2,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0,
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
          d: "M18.2589 8.71454L18 9.75L17.7411 8.71454C17.4388 7.50533 16.4947 6.56117 15.2855 6.25887L14.25 6L15.2855 5.74113C16.4947 5.43883 17.4388 4.49467 17.7411 3.28546L18 2.25L18.2589 3.28546C18.5612 4.49467 19.5053 5.43883 20.7145 5.74113L21.75 6L20.7145 6.25887C19.5053 6.56117 18.5612 7.50533 18.2589 8.71454Z",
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
              opacity: [1, 0.3, 1, 0.3, 1],
              scale: [1, 1.2, 1, 1.1, 1],
              transition: {
                duration: 1.5,
                times: [0, 0.2, 0.4, 0.6, 1],
                delay: 0.15,
                ease: "easeInOut",
              },
            },
            waiting: {
              opacity: 1,
              scale: 1,
            },
            working: {
              opacity: [1, 0.4, 1],
              scale: [1, 0.7, 1],
              transition: {
                duration: 1.2,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.3,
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
          d: "M16.8942 20.5673L16.5 21.75L16.1058 20.5673C15.8818 19.8954 15.3546 19.3682 14.6827 19.1442L13.5 18.75L14.6827 18.3558C15.3546 18.1318 15.8818 17.6046 16.1058 16.9327L16.5 15.75L16.8942 16.9327C17.1182 17.6046 17.6454 18.1318 18.3173 18.3558L19.5 18.75L18.3173 19.1442C17.6454 19.3682 17.1182 19.8954 16.8942 20.5673Z",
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
              opacity: [1, 0.3, 1, 0.3, 1],
              scale: [1, 1.2, 1, 1.1, 1],
              transition: {
                duration: 1.5,
                times: [0, 0.2, 0.4, 0.6, 1],
                delay: 0.3,
                ease: "easeInOut",
              },
            },
            waiting: {
              opacity: 1,
              scale: 1,
            },
            working: {
              opacity: [1, 0.4, 1],
              scale: [1, 0.7, 1],
              transition: {
                duration: 1.2,
                ease: "easeInOut",
                repeat: Infinity,
                delay: 0.6,
              },
            },
            failed: {
              opacity: 0,
              scale: 0.5,
            },
            done: {
              opacity: 0,
              scale: 0.5,
            },
          },
        },
      },
    ],
  },
});
