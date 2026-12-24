import {
  afterNextRender,
  effect,
  ElementRef,
  inject,
  signal,
  untracked,
} from "@angular/core";
import type { Signal } from "@angular/core";

import { attachTrigger } from "./icon-trigger.js";
import type { IconTrigger } from "./icon-trigger.js";

/** Plays the component's icon on its trigger, once it's in the browser. */
export const injectIconTrigger = (
  trigger: Signal<IconTrigger>,
  icon: { start: () => void; stop: () => void },
  isPaused?: () => boolean
): void => {
  const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const isRendered = signal(false);
  afterNextRender(() => isRendered.set(true));

  effect((onCleanup) => {
    if (!isRendered()) {
      return;
    }
    const chosen = trigger();
    onCleanup(untracked(() => attachTrigger(host, chosen, icon, isPaused)));
  });
};
