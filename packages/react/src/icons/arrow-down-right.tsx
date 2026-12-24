"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface ArrowDownRightIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ArrowDownRightIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const HEAD_VARIANTS: Variants = {
  normal: { translateX: 0, translateY: 0 },
  animate: {
    translateX: [0, -3, 0],
    translateY: [0, -3, 0],
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const ArrowDownRightIcon = forwardRef<
  ArrowDownRightIconHandle,
  ArrowDownRightIconProps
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
        <motion.path
          animate={controls}
          d="m4.5 4.5 15 15m0 0V8.25m0 11.25H8.25"
          initial="normal"
          variants={HEAD_VARIANTS}
        />
      </svg>
    </div>
  );
});

ArrowDownRightIcon.displayName = "ArrowDownRightIcon";

export { ArrowDownRightIcon };
