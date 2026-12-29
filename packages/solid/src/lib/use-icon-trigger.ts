import { createEffect } from "solid-js";

import { attachTrigger } from "@/icon-trigger";
import type { IconTrigger } from "@/icon-trigger";

/** Plays an icon on its trigger; returns the ref for the icon's root. */
export const useIconTrigger = (
  trigger: () => IconTrigger,
  icon: { startAnimation: () => void; stopAnimation: () => void }
) => {
  let root: HTMLDivElement | undefined;

  // What the effect returns stops listening, on a new trigger and on removal.
  createEffect(trigger, (chosen) =>
    root
      ? attachTrigger(root, chosen, {
          start: icon.startAnimation,
          stop: icon.stopAnimation,
        })
      : undefined
  );

  return (element: HTMLDivElement) => {
    root = element;
  };
};
