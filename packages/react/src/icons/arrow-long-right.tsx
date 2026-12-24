"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface ArrowLongRightIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ArrowLongRightIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const ARROW_HEAD_VARIANTS: Variants = {
  normal: { translateX: 0 },
  animate: {
    translateX: [0, -3, 0],
    transition: {
      duration: 0.4,
    },
  },
};

const LINE_VARIANTS: Variants = {
  normal: { d: "M21 12H3" },
  animate: {
    d: ["M21 12H3", "M18 12H3", "M21 12H3"],
    transition: {
      duration: 0.4,
    },
  },
};

const ArrowLongRightIcon = forwardRef<
  ArrowLongRightIconHandle,
  ArrowLongRightIconProps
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
          d="M17.25 8.25 21 12m0 0-3.75 3.75"
          variants={ARROW_HEAD_VARIANTS}
        />
        <motion.path animate={controls} d="M21 12H3" variants={LINE_VARIANTS} />
      </svg>
    </div>
  );
});

ArrowLongRightIcon.displayName = "ArrowLongRightIcon";

export { ArrowLongRightIcon };
