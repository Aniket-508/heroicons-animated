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

export interface WifiIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface WifiIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const ARC_VARIANTS: Variants = {
  normal: { opacity: 1, scale: 1 },
  animate: (custom: number) => ({
    opacity: 0,
    scale: 0,
    transition: {
      opacity: {
        duration: 0.2,
        ease: "easeInOut",
        repeat: 1,
        repeatType: "reverse",
        repeatDelay: 0.2,
        delay: 0.2 * (custom - 1),
      },
      scale: {
        duration: 0.2,
        ease: "easeInOut",
        repeat: 1,
        repeatType: "reverse",
        repeatDelay: 0.2,
        delay: 0.2 * (custom - 1),
      },
    },
  }),
  waiting: { opacity: 1, scale: 1 },
  working: (custom: number) => ({
    opacity: [1, 0.2, 1],
    scale: 1,
    transition: {
      duration: 1.2,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
      delay: custom * 0.2,
    },
  }),
  failed: { opacity: 1, scale: 1 },
  done: { opacity: 1, scale: 1 },
};

const WifiIcon = forwardRef<WifiIconHandle, WifiIconProps>(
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
          <path d="M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0" />
          <motion.path
            animate={controls}
            custom={1}
            d="M8.288 15.038a5.25 5.25 0 0 1 7.424 0"
            initial={initial}
            variants={ARC_VARIANTS}
          />
          <motion.path
            animate={controls}
            custom={2}
            d="M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0"
            initial={initial}
            variants={ARC_VARIANTS}
          />
          <motion.path
            animate={controls}
            custom={3}
            d="M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0"
            initial={initial}
            variants={ARC_VARIANTS}
          />
          <IconStateMark cx={18.5} cy={18.75} mark={mark} />
        </svg>
      </div>
    );
  }
);

WifiIcon.displayName = "WifiIcon";

export { WifiIcon };
