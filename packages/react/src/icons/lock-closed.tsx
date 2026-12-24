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

export interface LockClosedIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface LockClosedIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const SHACKLE =
  "M16.5 10.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5";
// The same commands with the right leg cut short, so one morphs to the other.
const OPEN_SHACKLE =
  "M16.5 7.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5";

const UPRIGHT = { rotate: 0, scale: 1 };

const SVG_VARIANTS: Variants = {
  normal: {
    rotate: 0,
    scale: 1,
  },
  animate: {
    rotate: [-3, 2, -2, 1, 0],
    scale: [1, 1.02, 0.98, 1],
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
  waiting: UPRIGHT,
  working: UPRIGHT,
  failed: UPRIGHT,
  done: UPRIGHT,
};

const SHACKLE_VARIANTS: Variants = {
  normal: {
    d: SHACKLE,
    y: 0,
  },
  animate: {
    y: [0, -1, 0],
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
  waiting: { d: SHACKLE, y: 0 },
  working: {
    d: SHACKLE,
    y: [0, -1.5, 0, -1.5, 0],
    transition: {
      duration: 0.7,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
      repeatDelay: 0.5,
    },
  },
  failed: { d: SHACKLE, y: 0 },
  done: { d: OPEN_SHACKLE, y: 0 },
};

const LockClosedIcon = forwardRef<LockClosedIconHandle, LockClosedIconProps>(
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
        <motion.svg
          animate={controls}
          fill="none"
          height={size}
          initial={initial}
          stroke="currentColor"
          strokeDasharray={strokeDasharray}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          variants={SVG_VARIANTS}
          viewBox="0 0 24 24"
          width={size}
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            animate={controls}
            d="M16.5 10.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5"
            initial={initial}
            variants={SHACKLE_VARIANTS}
          />
          <path d="M6.75 21.75H17.25C18.4926 21.75 19.5 20.7426 19.5 19.5V12.75C19.5 11.5074 18.4926 10.5 17.25 10.5H6.75C5.50736 10.5 4.5 11.5074 4.5 12.75V19.5C4.5 20.7426 5.50736 21.75 6.75 21.75Z" />
          <IconStateMark cx={12} cy={16.125} mark={mark} />
        </motion.svg>
      </div>
    );
  }
);

LockClosedIcon.displayName = "LockClosedIcon";

export { LockClosedIcon };
