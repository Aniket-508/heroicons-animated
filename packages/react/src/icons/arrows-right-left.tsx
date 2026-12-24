"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface ArrowsRightLeftIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ArrowsRightLeftIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const LEFT_ARROW_VARIANTS: Variants = {
  normal: { translateX: 0 },
  animate: {
    translateX: [0, -2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};

const RIGHT_ARROW_VARIANTS: Variants = {
  normal: { translateX: 0 },
  animate: {
    translateX: [0, 2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};

const ArrowsRightLeftIcon = forwardRef<
  ArrowsRightLeftIconHandle,
  ArrowsRightLeftIconProps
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
        <motion.g animate={controls} variants={LEFT_ARROW_VARIANTS}>
          <path d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5" />
        </motion.g>
        <motion.g animate={controls} variants={RIGHT_ARROW_VARIANTS}>
          <path d="M16.5 3L21 7.5m0 0L16.5 12M21 7.5H7.5" />
        </motion.g>
      </svg>
    </div>
  );
});

ArrowsRightLeftIcon.displayName = "ArrowsRightLeftIcon";

export { ArrowsRightLeftIcon };
