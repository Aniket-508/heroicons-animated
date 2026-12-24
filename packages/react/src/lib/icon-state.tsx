"use client";

import type { Variants } from "motion/react";
import { motion, PresenceContext, useAnimation } from "motion/react";
import { useEffect, useId, useRef } from "react";
import type { RefObject } from "react";

/** What the thing an icon stands for is doing. */
export type IconState = "idle" | "waiting" | "working" | "failed" | "done";

// Motion 11 and 12 export this type under different names.
type Controls = ReturnType<typeof useAnimation>;

const PULSE = {
  keyframes: [{ opacity: 1 }, { opacity: 0.45 }, { opacity: 1 }],
  options: {
    duration: 1800,
    easing: "ease-in-out",
    iterations: Number.POSITIVE_INFINITY,
  },
};

const SHAKE = {
  keyframes: [0, -6, 5, -3, 2, 0].map((x) => ({
    transform: `translateX(${x}%)`,
  })),
  options: { duration: 400, easing: "ease-in-out", iterations: 1 },
};

/** What draws an icon's check and cross, and clears room for them. */
interface StateMark {
  controls: Controls;
  initial: string;
  maskId: string;
  /** The `mask` of the parts a `notch` is cut from, while a mark shows. */
  mask: string | undefined;
}

/** What the whole icon does in a state, around the motion of its parts. */
const rootMotion = (state: IconState, reduced: boolean) => {
  // A fade isn't movement: with reduced motion it also stands in for the work.
  if (state === "waiting" || (state === "working" && reduced)) {
    return PULSE;
  }
  return state === "failed" && !reduced ? SHAKE : undefined;
};

/**
 * Moves an icon's parts to the variant named after `state` (`normal` for
 * idle). Every part must set the same values in every state variant, since a
 * value a variant leaves out keeps its last animation, loops included. A
 * loop's last keyframe is its rest pose, which reduced motion shows.
 */
export const useIconState = (
  rootRef: RefObject<HTMLDivElement | null>,
  controls: Controls,
  state: IconState
) => {
  const variant = state === "idle" ? "normal" : state;
  const shown = useRef(state);
  // Its own controls: some icons play a function on every part of theirs.
  const markControls = useAnimation();
  const maskId = useId();

  useEffect(() => {
    const loops = state === "waiting" || state === "working";
    // An icon that appears failed or done is drawn that way: only a change plays.
    if (shown.current === state && !loops) {
      // An AnimatePresence with initial={false} skips the parts' initial pose.
      if (state !== "idle") {
        controls.set(variant);
      }
      return;
    }
    shown.current = state;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    for (const parts of [controls, markControls]) {
      if (reduced) {
        parts.stop();
        parts.set(variant);
      } else {
        parts.start(variant);
      }
    }
    const motionOfRoot = rootMotion(state, reduced);
    const playing =
      motionOfRoot &&
      rootRef.current?.animate(motionOfRoot.keyframes, motionOfRoot.options);
    return () => playing?.cancel();
  }, [controls, markControls, rootRef, state, variant]);

  return {
    initial: variant,
    mark: {
      controls: markControls,
      initial: variant,
      mask:
        state === "failed" || state === "done" ? `url(#${maskId})` : undefined,
      maskId,
    } satisfies StateMark,
    /** For the svg: a waiting icon is dashed. */
    strokeDasharray: state === "waiting" ? "1.5 3" : undefined,
  };
};

const HIDDEN = {
  opacity: 0,
  pathLength: 0,
  transition: { duration: 0.15 },
};

const DRAWN = {
  opacity: 1,
  pathLength: 1,
  transition: {
    opacity: { delay: 0.15, duration: 0.01 },
    pathLength: { delay: 0.15, duration: 0.35, ease: "easeOut" as const },
  },
};

const CHECK_VARIANTS: Variants = {
  normal: HIDDEN,
  waiting: HIDDEN,
  working: HIDDEN,
  failed: HIDDEN,
  done: DRAWN,
};

const CROSS_VARIANTS: Variants = {
  normal: HIDDEN,
  waiting: HIDDEN,
  working: HIDDEN,
  failed: DRAWN,
  done: HIDDEN,
};

const NOTCH_VARIANTS: Variants = {
  normal: { opacity: 0 },
  waiting: { opacity: 0 },
  working: { opacity: 0 },
  failed: { opacity: 1, transition: { duration: 0.15 } },
  done: { opacity: 1, transition: { duration: 0.15 } },
};

interface IconStateMarkProps {
  mark: StateMark;
  /** The mark's centre, on the 24 grid. */
  cx: number;
  cy: number;
  /** Cuts a gap around the mark out of the parts masked with `mark.mask`. */
  notch?: boolean;
}

/** The check of a done icon and the cross of a failed one, in Heroicons' sizes. */
export const IconStateMark = ({
  mark: { controls, initial, maskId },
  cx,
  cy,
  notch = false,
}: IconStateMarkProps) => (
  // Outside any AnimatePresence around the icon: one with initial={false} would
  // skip the pose that hides the marks.
  <PresenceContext.Provider value={null}>
    {notch && (
      <mask
        height={48}
        id={maskId}
        maskUnits="userSpaceOnUse"
        width={48}
        x={-12}
        y={-12}
      >
        <path d="M-12-12h48v48h-48z" fill="white" stroke="none" />
        <motion.circle
          animate={controls}
          cx={cx}
          cy={cy}
          fill="black"
          initial={initial}
          r={5.25}
          stroke="none"
          variants={NOTCH_VARIANTS}
        />
      </mask>
    )}
    <motion.path
      animate={controls}
      d={`M${cx - 3} ${cy + 0.375}l2.25 2.25 3.75-5.25`}
      initial={initial}
      variants={CHECK_VARIANTS}
    />
    <motion.path
      animate={controls}
      d={`M${cx - 2.25} ${cy - 2.25}l4.5 4.5m0-4.5-4.5 4.5`}
      initial={initial}
      variants={CROSS_VARIANTS}
    />
  </PresenceContext.Provider>
);
