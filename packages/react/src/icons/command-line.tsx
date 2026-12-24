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

export interface CommandLineIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CommandLineIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const TEXT_VARIANTS: Variants = {
  normal: {
    opacity: 1,
    x: 0,
  },
  animate: {
    opacity: [1, 0, 1],
    transition: {
      duration: 0.8,
      ease: "linear",
      repeat: Number.POSITIVE_INFINITY,
    },
  },
  waiting: { opacity: 1, x: 0 },
  working: {
    opacity: 1,
    x: [0, 0, 1.5, 1.5, 3, 3, 0],
    transition: {
      duration: 1.4,
      times: [0, 0.2, 0.25, 0.5, 0.55, 0.9, 1],
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
    },
  },
  // The mark takes the cursor's place on the prompt's line.
  failed: { opacity: 0, x: 0 },
  done: { opacity: 0, x: 0 },
};

const CommandLineIcon = forwardRef<CommandLineIconHandle, CommandLineIconProps>(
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
          <path d="M5.25 20.25H18.75C19.9926 20.25 21 19.2426 21 18V6C21 4.75736 19.9926 3.75 18.75 3.75H5.25C4.00736 3.75 3 4.75736 3 6V18C3 19.2426 4.00736 20.25 5.25 20.25Z" />
          <path d="M6.75 7.5L9.75 9.75L6.75 12" />
          <motion.path
            animate={controls}
            d="M11.25 12H14.25"
            initial={initial}
            variants={TEXT_VARIANTS}
          />
          <IconStateMark cx={15.25} cy={9.75} mark={mark} />
        </svg>
      </div>
    );
  }
);

CommandLineIcon.displayName = "CommandLineIcon";

export { CommandLineIcon };
