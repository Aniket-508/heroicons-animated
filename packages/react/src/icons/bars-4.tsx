"use client";

import type { Transition, Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface Bars4IconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface Bars4IconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const TRANSITION: Transition = {
  duration: 0.3,
  ease: "easeInOut",
};

const CREATE_BAR_VARIANTS = (delay: number): Variants => ({
  normal: {
    scaleX: 1,
    transition: TRANSITION,
  },
  animate: {
    scaleX: [1, 0.6, 1],
    transition: {
      ...TRANSITION,
      delay,
    },
  },
});

const BARS = [
  { d: "M3.75 5.25h16.5", delay: 0 },
  { d: "M3.75 9.75h16.5", delay: 0.1 },
  { d: "M3.75 14.25h16.5", delay: 0.2 },
  { d: "M3.75 18.75h16.5", delay: 0.3 },
];

const Bars4Icon = forwardRef<Bars4IconHandle, Bars4IconProps>(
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
          {BARS.map((bar) => (
            <motion.path
              animate={controls}
              d={bar.d}
              initial="normal"
              key={bar.d}
              style={{ transformOrigin: "center" }}
              variants={CREATE_BAR_VARIANTS(bar.delay)}
            />
          ))}
        </svg>
      </div>
    );
  }
);

Bars4Icon.displayName = "Bars4Icon";

export { Bars4Icon };
