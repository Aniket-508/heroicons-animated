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

export interface ChatBubbleLeftEllipsisIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ChatBubbleLeftEllipsisIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
  trigger?: IconTrigger;
}

const DOT_VARIANTS: Variants = {
  normal: {
    opacity: 1,
  },
  animate: (custom: number) => ({
    opacity: [1, 0, 0, 1, 1, 0, 0, 1],
    transition: {
      opacity: {
        times: [
          0,
          0.1,
          0.1 + custom * 0.1,
          0.1 + custom * 0.1 + 0.1,
          0.5,
          0.6,
          0.6 + custom * 0.1,
          0.6 + custom * 0.1 + 0.1,
        ],
        duration: 1.5,
      },
    },
  }),
  waiting: { opacity: 1 },
  working: (custom: number) => ({
    opacity: [1, 0.2, 1],
    transition: {
      duration: 1,
      ease: "easeInOut",
      repeat: Number.POSITIVE_INFINITY,
      delay: custom * 0.2,
    },
  }),
  failed: { opacity: 0 },
  done: { opacity: 0 },
};

const ChatBubbleLeftEllipsisIcon = forwardRef<
  ChatBubbleLeftEllipsisIconHandle,
  ChatBubbleLeftEllipsisIconProps
>(({ className, size = 28, state = "idle", trigger, ...props }, ref) => {
  const controls = useAnimation();

  const rootRef = useIconTrigger(
    ref,
    trigger,
    {
      startAnimation: () => controls.start("animate"),
      stopAnimation: () => controls.start("normal"),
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
        {[
          {
            d: "M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
            index: 0,
          },
          {
            d: "M12.75 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
            index: 1,
          },
          {
            d: "M16.875 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0",
            index: 2,
          },
        ].map((dot) => (
          <motion.path
            animate={controls}
            custom={dot.index}
            d={dot.d}
            initial={initial}
            key={dot.index}
            variants={DOT_VARIANTS}
          />
        ))}
        <path d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
        <IconStateMark cx={12} cy={9.75} mark={mark} />
      </svg>
    </div>
  );
});

ChatBubbleLeftEllipsisIcon.displayName = "ChatBubbleLeftEllipsisIcon";

export { ChatBubbleLeftEllipsisIcon };
