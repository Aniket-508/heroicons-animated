"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface ArrowsUpDownIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ArrowsUpDownIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const UP_ARROW_VARIANTS: Variants = {
  normal: { translateY: 0 },
  animate: {
    translateY: [0, -2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};

const DOWN_ARROW_VARIANTS: Variants = {
  normal: { translateY: 0 },
  animate: {
    translateY: [0, 2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};

const ArrowsUpDownIcon = forwardRef<
  ArrowsUpDownIconHandle,
  ArrowsUpDownIconProps
>(({ className, size = 28, trigger, ...props }, ref) => {
  const controls = useAnimation();

  const rootRef = useIconTrigger(ref, trigger, {
    startAnimation: () => controls.start("animate"),
    stopAnimation: () => controls.start("normal"),
  });

  return (
    <div className={cn(className)} ref={rootRef} {...props}>
      <svg
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.g animate={controls} variants={UP_ARROW_VARIANTS}>
          <path d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5" />
        </motion.g>
        <motion.g animate={controls} variants={DOWN_ARROW_VARIANTS}>
          <path d="M21 16.5L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
        </motion.g>
      </svg>
    </div>
  );
});

ArrowsUpDownIcon.displayName = "ArrowsUpDownIcon";

export { ArrowsUpDownIcon };
