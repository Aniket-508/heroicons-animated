"use client";

// Generated from icons/cpu-chip.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type CpuChipIconHandle = AnimatedIconHandle;

export const CpuChipIcon = createIcon("CpuChipIcon", {
  controls: ["c0"],
  name: "cpu-chip",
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
    mark: [12, 12],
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
          d: "M8.25 3V4.5",
        },
        id: "n1",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleY: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 3V4.5",
        },
        id: "n2",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleY: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M15.75 3V4.5",
        },
        id: "n3",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleY: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M4.5 8.25H3",
        },
        id: "n4",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleX: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M4.5 12H3",
        },
        id: "n5",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleX: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M4.5 15.75H3",
        },
        id: "n6",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleX: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M21 8.25H19.5",
        },
        id: "n7",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleX: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M21 12H19.5",
        },
        id: "n8",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleX: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M21 15.75H19.5",
        },
        id: "n9",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleX: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleX: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleX: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M8.25 19.5V21",
        },
        id: "n10",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleY: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M12 19.5V21",
        },
        id: "n11",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleY: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M15.75 19.5V21",
        },
        id: "n12",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          transition: {
            duration: 0.5,
            ease: "easeInOut",
            repeat: 1,
          },
          variants: {
            normal: {
              scale: 1,
              scaleY: 1,
              rotate: 0,
              opacity: 1,
            },
            animate: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.8, 1],
            },
            waiting: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            working: {
              scaleY: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
              transition: {
                duration: 0.9,
                ease: "easeInOut",
                repeat: Infinity,
              },
            },
            failed: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
            done: {
              scaleY: 1,
              opacity: 1,
              transition: {
                duration: 0.2,
              },
            },
          },
        },
      },
      {
        attrs: {
          d: "M6.75 19.5H17.25C18.4926 19.5 19.5 18.4926 19.5 17.25V6.75C19.5 5.50736 18.4926 4.5 17.25 4.5H6.75C5.50736 4.5 4.5 5.50736 4.5 6.75V17.25C4.5 18.4926 5.50736 19.5 6.75 19.5ZM7.5 7.5H16.5V16.5H7.5V7.5Z",
        },
        id: "n13",
        tag: "path",
        motion: {
          controls: "c0",
          initial: "normal",
          variants: {
            normal: {
              d: "M6.75 19.5H17.25C18.4926 19.5 19.5 18.4926 19.5 17.25V6.75C19.5 5.50736 18.4926 4.5 17.25 4.5H6.75C5.50736 4.5 4.5 5.50736 4.5 6.75V17.25C4.5 18.4926 5.50736 19.5 6.75 19.5ZM7.5 7.5H16.5V16.5H7.5V7.5Z",
            },
            waiting: {
              d: "M6.75 19.5H17.25C18.4926 19.5 19.5 18.4926 19.5 17.25V6.75C19.5 5.50736 18.4926 4.5 17.25 4.5H6.75C5.50736 4.5 4.5 5.50736 4.5 6.75V17.25C4.5 18.4926 5.50736 19.5 6.75 19.5ZM7.5 7.5H16.5V16.5H7.5V7.5Z",
            },
            working: {
              d: "M6.75 19.5H17.25C18.4926 19.5 19.5 18.4926 19.5 17.25V6.75C19.5 5.50736 18.4926 4.5 17.25 4.5H6.75C5.50736 4.5 4.5 5.50736 4.5 6.75V17.25C4.5 18.4926 5.50736 19.5 6.75 19.5ZM7.5 7.5H16.5V16.5H7.5V7.5Z",
            },
            failed: {
              d: "M6.75 19.5H17.25C18.4926 19.5 19.5 18.4926 19.5 17.25V6.75C19.5 5.50736 18.4926 4.5 17.25 4.5H6.75C5.50736 4.5 4.5 5.50736 4.5 6.75V17.25C4.5 18.4926 5.50736 19.5 6.75 19.5ZM12 4.5H12V4.5H12V4.5Z",
            },
            done: {
              d: "M6.75 19.5H17.25C18.4926 19.5 19.5 18.4926 19.5 17.25V6.75C19.5 5.50736 18.4926 4.5 17.25 4.5H6.75C5.50736 4.5 4.5 5.50736 4.5 6.75V17.25C4.5 18.4926 5.50736 19.5 6.75 19.5ZM12 4.5H12V4.5H12V4.5Z",
            },
          },
        },
      },
    ],
  },
});
