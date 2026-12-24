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

export interface ClockIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ClockIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const HAND_TRANSITION: Transition = {
  duration: 0.6,
  ease: [0.4, 0, 0.2, 1],
};

const CLOCK = "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z";
// The same commands with the hands shrunk to nothing on the rim.
const FACE = "M21 12v0h0m0 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z";

const UPRIGHT = { rotate: 0, originX: "50%", originY: "50%" };

const HAND_VARIANTS: Variants = {
  normal: {
    d: CLOCK,
    rotate: 0,
    originX: "50%",
    originY: "50%",
  },
  animate: {
    rotate: 360,
    originX: "50%",
    originY: "50%",
  },
  waiting: { ...UPRIGHT, d: CLOCK },
  working: {
    ...UPRIGHT,
    d: CLOCK,
    rotate: 360,
    transition: {
      duration: 2,
      ease: "linear",
      repeat: Number.POSITIVE_INFINITY,
    },
  },
  failed: { ...UPRIGHT, d: FACE },
  done: { ...UPRIGHT, d: FACE },
};

const ClockIcon = forwardRef<ClockIconHandle, ClockIconProps>(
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
            d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            initial={initial}
            transition={HAND_TRANSITION}
            variants={HAND_VARIANTS}
          />
          <IconStateMark cx={12} cy={12} mark={mark} />
        </svg>
      </div>
    );
  }
);

ClockIcon.displayName = "ClockIcon";

export { ClockIcon };
