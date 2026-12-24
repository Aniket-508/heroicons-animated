"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface DevicePhoneMobileIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface DevicePhoneMobileIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const DEVICE_VARIANTS: Variants = {
  normal: {
    rotate: 0,
  },
  animate: {
    rotate: [0, -5, 5, -5, 5, -3, 3, 0],
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const DevicePhoneMobileIcon = forwardRef<
  DevicePhoneMobileIconHandle,
  DevicePhoneMobileIconProps
>(({ className, size = 28, trigger, ...props }, ref) => {
  const controls = useAnimation();

  const rootRef = useIconTrigger(ref, trigger, {
    startAnimation: () => controls.start("animate"),
    stopAnimation: () => controls.start("normal"),
  });

  return (
    <div className={cn(className)} ref={rootRef} {...props}>
      <motion.svg
        animate={controls}
        fill="none"
        height={size}
        initial="normal"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        variants={DEVICE_VARIANTS}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M10.5 1.5H8.25C7.00736 1.5 6 2.50736 6 3.75V20.25C6 21.4926 7.00736 22.5 8.25 22.5H15.75C16.9926 22.5 18 21.4926 18 20.25V3.75C18 2.50736 16.9926 1.5 15.75 1.5H13.5M10.5 1.5V3H13.5V1.5M10.5 1.5H13.5M10.5 20.25H13.5" />
      </motion.svg>
    </div>
  );
});

DevicePhoneMobileIcon.displayName = "DevicePhoneMobileIcon";

export { DevicePhoneMobileIcon };
