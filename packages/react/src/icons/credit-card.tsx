"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";

import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { IconStateMark, useIconState } from "@/lib/icon-state";
import type { IconState } from "@/lib/icon-state";
import { cn } from "@/lib/utils";

export interface CreditCardIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CreditCardIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const LINE_VARIANTS: Variants = {
  visible: { pathLength: 1, opacity: 1 },
  hidden: { pathLength: 0, opacity: 0 },
  normal: { pathLength: 1, opacity: 1 },
  waiting: { pathLength: 1, opacity: 1 },
  working: (index: number) => ({
    opacity: 1,
    pathLength: [1, 0, 1],
    transition: {
      duration: 1.4,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
      delay: index * 0.2,
    },
  }),
  failed: { pathLength: 1, opacity: 1 },
  done: { pathLength: 1, opacity: 1 },
};

const CreditCardIcon = forwardRef<CreditCardIconHandle, CreditCardIconProps>(
  ({ className, size = 28, state = "idle", trigger, ...props }, ref) => {
    const controls = useAnimation();

    const rootRef = useIconTrigger(
      ref,
      trigger,
      {
        startAnimation: async () => {
          await controls.start((i) => ({
            pathLength: 0,
            opacity: 0,
            transition: { delay: i * 0.1, duration: 0.3 },
          }));
          await controls.start((i) => ({
            pathLength: 1,
            opacity: 1,
            transition: { delay: i * 0.1, duration: 0.3 },
          }));
        },
        stopAnimation: () => controls.start("visible"),
      },
      state !== "idle"
    );
    const { initial, mark, strokeDasharray } = useIconState(
      rootRef,
      controls,
      state
    );

    return (
      <div className={cn(className)} ref={rootRef} {...props}>
        <svg
          fill="none"
          height={size}
          stroke="currentColor"
          strokeDasharray={strokeDasharray}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          width={size}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M2.25 8.25h19.5M2.25 9h19.5M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
          {[
            { d: "M5.25 14.25h6", index: 0 },
            { d: "M5.25 16.5h3", index: 1 },
          ].map((line) => (
            <motion.path
              animate={controls}
              custom={line.index}
              d={line.d}
              initial={initial}
              key={line.index}
              variants={LINE_VARIANTS}
            />
          ))}
          <IconStateMark cx={16.5} cy={14.25} mark={mark} />
        </svg>
      </div>
    );
  }
);

CreditCardIcon.displayName = "CreditCardIcon";

export { CreditCardIcon };
