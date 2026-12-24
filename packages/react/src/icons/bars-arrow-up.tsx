"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface BarsArrowUpIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface BarsArrowUpIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const ARROW_VARIANTS: Variants = {
  normal: { translateY: 0 },
  animate: {
    translateY: [0, -2, 0],
    transition: {
      duration: 0.5,
      times: [0, 0.4, 1],
    },
  },
};

const BarsArrowUpIcon = forwardRef<BarsArrowUpIconHandle, BarsArrowUpIconProps>(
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
          <path d="M3 4.5h14.25M3 9h9.75M3 13.5h5.25" />
          <motion.path
            animate={controls}
            d="M13.5 12.75L17.25 9L21 12.75M17.25 9v12"
            initial="normal"
            variants={ARROW_VARIANTS}
          />
        </svg>
      </div>
    );
  }
);

BarsArrowUpIcon.displayName = "BarsArrowUpIcon";

export { BarsArrowUpIcon };
