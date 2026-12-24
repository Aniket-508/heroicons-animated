"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface PauseIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface PauseIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const BASE_VARIANTS: Variants = {
  normal: {
    y: 0,
  },
};

const BASE_TRANSITION = {
  transition: {
    times: [0, 0.2, 0.5, 1],
    duration: 0.5,
    stiffness: 260,
    damping: 20,
  },
};

const LEFT_BAR_VARIANTS: Variants = {
  ...BASE_VARIANTS,
  animate: {
    y: [0, 0, 2, 0],
    ...BASE_TRANSITION,
  },
};

const RIGHT_BAR_VARIANTS: Variants = {
  ...BASE_VARIANTS,
  animate: {
    y: [0, 2, 0, 0],
    ...BASE_TRANSITION,
  },
};

const PauseIcon = forwardRef<PauseIconHandle, PauseIconProps>(
  ({ className, size = 28, trigger, ...props }, ref) => {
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
          <motion.path
            animate={controls}
            d="M15.75 5.25v13.5"
            variants={LEFT_BAR_VARIANTS}
          />
          <motion.path
            animate={controls}
            d="M8.25 5.25v13.5"
            variants={RIGHT_BAR_VARIANTS}
          />
        </svg>
      </div>
    );
  }
);

PauseIcon.displayName = "PauseIcon";

export { PauseIcon };
