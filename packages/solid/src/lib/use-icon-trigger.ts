import { createEffect, onCleanup } from "solid-js";

import { attachTrigger } from "@/icon-trigger";
import type { IconTrigger } from "@/icon-trigger";

/** Plays an icon on its trigger; returns the ref for the icon's root. */
export const useIconTrigger = (
  trigger: () => IconTrigger,
  icon: { startAnimation: () => void; stopAnimation: () => void }
) => {
  let root: HTMLDivElement | undefined;

  createEffect(() => {
    if (root) {
      onCleanup(
        attachTrigger(root, trigger(), {
          start: icon.startAnimation,
          stop: icon.stopAnimation,
        })
      );
    }
  });

  return (element: HTMLDivElement) => {
    root = element;
  };
};
