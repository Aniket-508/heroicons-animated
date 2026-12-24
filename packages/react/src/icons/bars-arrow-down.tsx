"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface BarsArrowDownIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface BarsArrowDownIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const ARROW_VARIANTS: Variants = {
  normal: { translateY: 0 },
  animate: {
    translateY: [0, 2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};

const BarsArrowDownIcon = forwardRef<
  BarsArrowDownIconHandle,
  BarsArrowDownIconProps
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
        <path d="M3 4.5h14.25M3 9h9.75M3 13.5h9.75" />
        <motion.path
          animate={controls}
          d="M17.25 9v12m0 0-3.75-3.75M17.25 21L21 17.25"
          initial="normal"
          variants={ARROW_VARIANTS}
        />
      </svg>
    </div>
  );
});

BarsArrowDownIcon.displayName = "BarsArrowDownIcon";

export { BarsArrowDownIcon };
