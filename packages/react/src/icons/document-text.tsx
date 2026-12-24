"use client";

import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef } from "react";

import { useIconTrigger } from "@/hooks/use-icon-trigger";
import type { IconTrigger } from "@/hooks/use-icon-trigger";
import { IconStateMark, useIconState } from "@/lib/icon-state";
import type { IconState } from "@/lib/icon-state";
import { cn } from "@/lib/utils";

export interface DocumentTextIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface DocumentTextIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const LINE_VARIANTS: Variants = {
  visible: { pathLength: 1, opacity: 1 },
  hidden: { pathLength: 0, opacity: 0 },
  normal: { pathLength: 1, opacity: 1 },
  waiting: { pathLength: 1, opacity: 1 },
  working: (index: number) => ({
    opacity: 1,
    pathLength: [1, 0, 1],
    transition: {
      duration: 1.4,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
      delay: index * 0.2,
    },
  }),
  failed: { pathLength: 1, opacity: 0 },
  done: { pathLength: 1, opacity: 0 },
};

const DocumentTextIcon = forwardRef<
  DocumentTextIconHandle,
  DocumentTextIconProps
>(({ className, size = 28, state = "idle", trigger, ...props }, ref) => {
  const controls = useAnimation();

  const rootRef = useIconTrigger(
    ref,
    trigger,
    {
      startAnimation: async () => {
        await controls.start((i) => ({
          pathLength: 0,
          opacity: 0,
          transition: { delay: i * 0.1, duration: 0.3 },
        }));
        await controls.start((i) => ({
          pathLength: 1,
          opacity: 1,
          transition: { delay: i * 0.1, duration: 0.3 },
        }));
      },
      stopAnimation: () => controls.start("visible"),
    },
    state !== "idle"
  );
  const { initial, mark, strokeDasharray } = useIconState(
    rootRef,
    controls,
    state
  );

  return (
    <div className={cn(className)} ref={rootRef} {...props}>
      <svg
        fill="none"
        height={size}
        stroke="currentColor"
        strokeDasharray={strokeDasharray}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
        {[
          { d: "M8.25 12.75h7.5", index: 0 },
          { d: "M8.25 15.75H12", index: 1 },
        ].map((line) => (
          <motion.path
            animate={controls}
            custom={line.index}
            d={line.d}
            initial={initial}
            key={line.index}
            variants={LINE_VARIANTS}
          />
        ))}
        <IconStateMark cx={12} cy={14.25} mark={mark} />
      </svg>
    </div>
  );
});

DocumentTextIcon.displayName = "DocumentTextIcon";

export { DocumentTextIcon };
