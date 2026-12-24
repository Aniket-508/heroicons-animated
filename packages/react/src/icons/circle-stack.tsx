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

export interface CircleStackIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CircleStackIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const STACK_VARIANTS: Variants = {
  normal: { scaleY: 1 },
  animate: {
    scaleY: [1, 1.08, 1],
    transition: {
      duration: 0.4,
      ease: "easeInOut",
    },
  },
  waiting: { scaleY: 1 },
  working: {
    scaleY: [1, 1.08, 0.96, 1],
    transition: {
      duration: 1.1,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
    },
  },
  failed: { scaleY: 1 },
  done: { scaleY: 1 },
};

const CircleStackIcon = forwardRef<CircleStackIconHandle, CircleStackIconProps>(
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
          variants={STACK_VARIANTS}
          viewBox="0 0 24 24"
          width={size}
          xmlns="http://www.w3.org/2000/svg"
        >
          <g mask={mark.mask}>
            <path d="M20.25 6.375C20.25 8.65317 16.5563 10.5 12 10.5C7.44365 10.5 3.75 8.65317 3.75 6.375M20.25 6.375C20.25 4.09683 16.5563 2.25 12 2.25C7.44365 2.25 3.75 4.09683 3.75 6.375M20.25 6.375V17.625C20.25 19.9032 16.5563 21.75 12 21.75C7.44365 21.75 3.75 19.9032 3.75 17.625V6.375M20.25 6.375V10.125M3.75 6.375V10.125M20.25 10.125V13.875C20.25 16.1532 16.5563 18 12 18C7.44365 18 3.75 16.1532 3.75 13.875V10.125M20.25 10.125C20.25 12.4032 16.5563 14.25 12 14.25C7.44365 14.25 3.75 12.4032 3.75 10.125" />
          </g>
          <IconStateMark cx={18} cy={18.25} mark={mark} notch />
        </motion.svg>
      </div>
    );
  }
);

CircleStackIcon.displayName = "CircleStackIcon";

export { CircleStackIcon };
