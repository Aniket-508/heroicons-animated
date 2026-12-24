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

export interface PaperAirplaneIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface PaperAirplaneIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

// Smaller and up to the left, leaving the corner to the mark.
const ASIDE = { scale: 0.85, x: -1.5, y: -1.5 };

const AIRPLANE_VARIANTS: Variants = {
  normal: {
    scale: 1,
    x: 0,
    y: 0,
  },
  animate: {
    scale: [1, 0.8, 1, 1, 1],
    x: [0, "-10%", "125%", "-150%", 0],
    transition: {
      default: { ease: "easeInOut", duration: 1.2 },
      x: {
        ease: "easeInOut",
        duration: 1.2,
        times: [0, 0.25, 0.5, 0.5, 1],
      },
    },
  },
  waiting: { scale: 1, x: 0, y: 0 },
  working: {
    scale: 1,
    x: [0, 1.5, 0, -1, 0],
    y: [0, -1.25, 0, 1, 0],
    transition: {
      duration: 1.6,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
    },
  },
  failed: ASIDE,
  done: ASIDE,
};

const PaperAirplaneIcon = forwardRef<
  PaperAirplaneIconHandle,
  PaperAirplaneIconProps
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
        <motion.g
          animate={controls}
          initial={initial}
          variants={AIRPLANE_VARIANTS}
        >
          <path d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
        </motion.g>
        <IconStateMark cx={18.25} cy={18.5} mark={mark} />
      </svg>
    </div>
  );
});

PaperAirplaneIcon.displayName = "PaperAirplaneIcon";

export { PaperAirplaneIcon };
