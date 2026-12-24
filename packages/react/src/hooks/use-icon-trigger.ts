"use client";

import { useEffect, useImperativeHandle, useRef } from "react";
import type { Ref } from "react";

/** What plays an icon by itself. */
export type IconTrigger = "hover" | "click" | "mount" | "none";

interface IconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

// Some icons loop until they are stopped; a click or mount plays them this long.
const MAX_PLAY_MS = 2000;

/**
 * Plays an icon on its trigger and through its ref, and returns the ref for
 * the icon's root element. The trigger listens on the closest
 * `[data-heroicon-trigger]` ancestor, or on the icon itself without one. An
 * icon with a ref plays only from code unless `trigger` says otherwise.
 *
 * While `paused`, neither the trigger nor the ref plays the icon.
 */
export const useIconTrigger = (
  ref: Ref<IconHandle>,
  chosenTrigger: IconTrigger | undefined,
  animation: IconHandle,
  paused = false
) => {
  const trigger = chosenTrigger ?? (ref ? "none" : "hover");
  const rootRef = useRef<HTMLDivElement>(null);
  const latest = useRef({ animation, paused });

  useEffect(() => {
    latest.current = { animation, paused };
  });

  useImperativeHandle(
    ref,
    () => ({
      startAnimation: () =>
        latest.current.paused
          ? undefined
          : latest.current.animation.startAnimation(),
      stopAnimation: () =>
        latest.current.paused
          ? undefined
          : latest.current.animation.stopAnimation(),
    }),
    []
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root || trigger === "none") {
      return;
    }
    const target = root.closest("[data-heroicon-trigger]") ?? root;
    const listeners = new AbortController();
    const { signal } = listeners;
    // Counts plays, so one that was replaced doesn't stop the one after it.
    let plays = 0;

    const start = () => {
      if (
        latest.current.paused ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      plays += 1;
      return latest.current.animation.startAnimation();
    };
    const stop = () => {
      if (!latest.current.paused) {
        latest.current.animation.stopAnimation();
      }
    };
    const playOnce = async () => {
      const playing = start();
      const play = plays;
      const finish = () => {
        if (play === plays && !signal.aborted) {
          stop();
        }
      };
      const timeUp = setTimeout(finish, MAX_PLAY_MS);
      await playing;
      clearTimeout(timeUp);
      finish();
    };

    if (trigger === "hover") {
      target.addEventListener("mouseenter", start, { signal });
      target.addEventListener("mouseleave", stop, { signal });
      // Keyboard focus only: a click also focuses, and the pointer already plays it.
      target.addEventListener(
        "focusin",
        (event) => {
          if ((event.target as Element).matches(":focus-visible")) {
            start();
          }
        },
        { signal }
      );
      target.addEventListener("focusout", stop, { signal });
    } else if (trigger === "click") {
      target.addEventListener("click", playOnce, { signal });
    } else {
      playOnce();
    }

    return () => listeners.abort();
  }, [trigger]);

  return rootRef;
};
