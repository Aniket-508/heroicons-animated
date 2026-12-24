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

export interface ArrowDownTrayIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ArrowDownTrayIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const ARROW_VARIANTS: Variants = {
  normal: { opacity: 1, translateY: 0 },
  animate: {
    translateY: [0, 2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
  waiting: { opacity: 1, translateY: 0 },
  // The arrow leaves the way it points and comes back in from behind.
  working: {
    opacity: [1, 0, 0, 1],
    translateY: [0, 4, -4, 0],
    transition: {
      duration: 1.1,
      times: [0, 0.45, 0.46, 1],
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
    },
  },
  failed: { opacity: 0, translateY: 0 },
  done: { opacity: 0, translateY: 4 },
};

const ArrowDownTrayIcon = forwardRef<
  ArrowDownTrayIconHandle,
  ArrowDownTrayIconProps
>(({ className, size = 28, state = "idle", trigger, ...props }, ref) => {
  const controls = useAnimation();

  const rootRef = useIconTrigger(
    ref,
    trigger,
    {
      startAnimation: () => controls.start("animate"),
      stopAnimation: () => controls.start("normal"),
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
        <path d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5" />
        <motion.g
          animate={controls}
          initial={initial}
          variants={ARROW_VARIANTS}
        >
          <path d="M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
        </motion.g>
        <IconStateMark cx={12} cy={10.5} mark={mark} />
      </svg>
    </div>
  );
});

ArrowDownTrayIcon.displayName = "ArrowDownTrayIcon";

export { ArrowDownTrayIcon };
