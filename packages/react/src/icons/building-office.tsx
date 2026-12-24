"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";
import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { cn } from "@/lib/utils";

export interface BuildingOfficeIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface BuildingOfficeIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  trigger?: IconTrigger;
}

const FLOOR_VARIANTS: Variants = {
  normal: {
    opacity: 1,
  },
  animate: (custom: number) => ({
    opacity: [0, 1],
    transition: {
      duration: 0.3,
      ease: "linear",
      delay: 0.1 + custom * 0.15,
    },
  }),
};

const FLOOR_LINES = [
  { path: "M9 12.75h1.5", y: 12.75, index: 0 },
  { path: "M13.5 12.75H15", y: 12.75, index: 0 },
  { path: "M9 9.75h1.5", y: 9.75, index: 1 },
  { path: "M13.5 9.75H15", y: 9.75, index: 1 },
  { path: "M9 6.75h1.5", y: 6.75, index: 2 },
  { path: "M13.5 6.75H15", y: 6.75, index: 2 },
] as const;

const BuildingOfficeIcon = forwardRef<
  BuildingOfficeIconHandle,
  BuildingOfficeIconProps
>(({ className, size = 28, trigger, ...props }, ref) => {
  const controls = useAnimation();

  const rootRef = useIconTrigger(ref, trigger, {
    startAnimation: () => controls.start("animate"),
    stopAnimation: () => controls.start("normal"),
  });

  /* oxlint-disable arrow-body-style -- scripts/extract-icons.ts copies the svg children verbatim into icon-data.json; the block-bodied map must stay as written */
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
        <path d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
        {FLOOR_LINES.map((floorLine, index) => {
          return (
            <motion.path
              animate={controls}
              custom={floorLine.index}
              d={floorLine.path}
              initial="normal"
              key={`${floorLine.y}-${index}`}
              variants={FLOOR_VARIANTS}
            />
          );
        })}
      </svg>
    </div>
  );
  /* oxlint-enable arrow-body-style */
});

BuildingOfficeIcon.displayName = "BuildingOfficeIcon";

export { BuildingOfficeIcon };
