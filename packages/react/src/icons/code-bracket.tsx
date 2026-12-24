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

export interface CodeBracketIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CodeBracketIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const CODE =
  "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5";
// The same commands with the slash shrunk to nothing on a bracket's end.
const BRACKETS =
  "M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m0 0 0 0";
// The dashes of the waiting outline, as fractions of the path's length: Motion
// draws a path with a pathLength in those.
const PATH_DASHES = "0.032 0.064";

const WHOLE = { d: CODE, opacity: 1, pathLength: 1, pathOffset: 0 };

const VARIANTS: Variants = {
  normal: {
    d: CODE,
    opacity: 1,
    pathLength: 1,
    pathOffset: 0,
    transition: {
      duration: 0.4,
      opacity: { duration: 0.1 },
    },
  },
  animate: {
    opacity: [0, 1],
    pathLength: [0, 1],
    pathOffset: [1, 0],
    transition: {
      duration: 0.6,
      ease: "linear",
      opacity: { duration: 0.1 },
    },
  },
  waiting: WHOLE,
  working: {
    ...WHOLE,
    pathLength: [1, 0.1, 1],
    transition: {
      duration: 1.6,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
    },
  },
  failed: { ...WHOLE, d: BRACKETS },
  done: { ...WHOLE, d: BRACKETS },
};

const CodeBracketIcon = forwardRef<CodeBracketIconHandle, CodeBracketIconProps>(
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
            d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"
            initial={initial}
            style={{ strokeDasharray: strokeDasharray && PATH_DASHES }}
            variants={VARIANTS}
          />
          <IconStateMark cx={12} cy={12} mark={mark} />
        </svg>
      </div>
    );
  }
);

CodeBracketIcon.displayName = "CodeBracketIcon";

export { CodeBracketIcon };
