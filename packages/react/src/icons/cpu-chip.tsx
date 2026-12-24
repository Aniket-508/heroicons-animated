"use client";

import type { Transition, Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";

import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { IconStateMark, useIconState } from "@/lib/icon-state";
import type { IconState } from "@/lib/icon-state";
import { cn } from "@/lib/utils";

export interface CpuChipIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CpuChipIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const TRANSITION: Transition = {
  duration: 0.5,
  ease: "easeInOut",
  repeat: 1,
};

// The pins repeat their transition by default; a state settles once.
const SETTLE: Transition = { duration: 0.2 };

const Y_VARIANTS: Variants = {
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
  waiting: { scaleY: 1, opacity: 1, transition: SETTLE },
  working: {
    scaleY: [1, 1.5, 1],
    opacity: [1, 0.5, 1],
    transition: {
      duration: 0.9,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
    },
  },
  failed: { scaleY: 1, opacity: 1, transition: SETTLE },
  done: { scaleY: 1, opacity: 1, transition: SETTLE },
};

const X_VARIANTS: Variants = {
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
  waiting: { scaleX: 1, opacity: 1, transition: SETTLE },
  working: {
    scaleX: [1, 1.5, 1],
    opacity: [1, 0.5, 1],
    transition: {
      duration: 0.9,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
    },
  },
  failed: { scaleX: 1, opacity: 1, transition: SETTLE },
  done: { scaleX: 1, opacity: 1, transition: SETTLE },
};

const CHIP =
  "M6.75 19.5H17.25C18.4926 19.5 19.5 18.4926 19.5 17.25V6.75C19.5 5.50736 18.4926 4.5 17.25 4.5H6.75C5.50736 4.5 4.5 5.50736 4.5 6.75V17.25C4.5 18.4926 5.50736 19.5 6.75 19.5ZM7.5 7.5H16.5V16.5H7.5V7.5Z";
// The same commands with the core shrunk to nothing on the top edge, so the
// mark has the whole chip.
const EMPTY_CHIP =
  "M6.75 19.5H17.25C18.4926 19.5 19.5 18.4926 19.5 17.25V6.75C19.5 5.50736 18.4926 4.5 17.25 4.5H6.75C5.50736 4.5 4.5 5.50736 4.5 6.75V17.25C4.5 18.4926 5.50736 19.5 6.75 19.5ZM12 4.5H12V4.5H12V4.5Z";

const CHIP_VARIANTS: Variants = {
  normal: { d: CHIP },
  waiting: { d: CHIP },
  working: { d: CHIP },
  failed: { d: EMPTY_CHIP },
  done: { d: EMPTY_CHIP },
};

const CpuChipIcon = forwardRef<CpuChipIconHandle, CpuChipIconProps>(
  ({ className, size = 28, state = "idle", trigger, ...props }, ref) => {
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
          <motion.path
            animate={controls}
            d="M8.25 3V4.5"
            initial={initial}
            transition={TRANSITION}
            variants={Y_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M12 3V4.5"
            initial={initial}
            transition={TRANSITION}
            variants={Y_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M15.75 3V4.5"
            initial={initial}
            transition={TRANSITION}
            variants={Y_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M4.5 8.25H3"
            initial={initial}
            transition={TRANSITION}
            variants={X_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M4.5 12H3"
            initial={initial}
            transition={TRANSITION}
            variants={X_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M4.5 15.75H3"
            initial={initial}
            transition={TRANSITION}
            variants={X_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M21 8.25H19.5"
            initial={initial}
            transition={TRANSITION}
            variants={X_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M21 12H19.5"
            initial={initial}
            transition={TRANSITION}
            variants={X_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M21 15.75H19.5"
            initial={initial}
            transition={TRANSITION}
            variants={X_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M8.25 19.5V21"
            initial={initial}
            transition={TRANSITION}
            variants={Y_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M12 19.5V21"
            initial={initial}
            transition={TRANSITION}
            variants={Y_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M15.75 19.5V21"
            initial={initial}
            transition={TRANSITION}
            variants={Y_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M6.75 19.5H17.25C18.4926 19.5 19.5 18.4926 19.5 17.25V6.75C19.5 5.50736 18.4926 4.5 17.25 4.5H6.75C5.50736 4.5 4.5 5.50736 4.5 6.75V17.25C4.5 18.4926 5.50736 19.5 6.75 19.5ZM7.5 7.5H16.5V16.5H7.5V7.5Z"
            initial={initial}
            variants={CHIP_VARIANTS}
          />
          <IconStateMark cx={12} cy={12} mark={mark} />
        </svg>
      </div>
    );
  }
);

CpuChipIcon.displayName = "CpuChipIcon";

export { CpuChipIcon };
