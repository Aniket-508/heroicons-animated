"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface ChevronDoubleUpIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ChevronDoubleUpIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const VARIANTS: Variants = {
  normal: { translateY: 0 },
  animate: {
    translateY: [0, -2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};

const ChevronDoubleUpIcon = forwardRef<
  ChevronDoubleUpIconHandle,
  ChevronDoubleUpIconProps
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
          d="m4.5 18.75 7.5-7.5 7.5 7.5"
          variants={VARIANTS}
        />
        <motion.path
          animate={controls}
          d="m4.5 12.75 7.5-7.5 7.5 7.5"
          variants={VARIANTS}
        />
      </svg>
    </div>
  );
});

ChevronDoubleUpIcon.displayName = "ChevronDoubleUpIcon";

export { ChevronDoubleUpIcon };
