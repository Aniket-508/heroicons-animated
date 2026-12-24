import { animate } from "motion";

import { attachTrigger } from "./icon-trigger";
import type { IconTrigger } from "./icon-trigger";
import type { HeroiconAnimation } from "./types";

const neutralValue = (prop: string): number =>
  prop === "scale" || prop === "opacity" || prop === "pathLength" ? 1 : 0;

const hasDataset = (element: Element): element is HTMLElement | SVGElement =>
  "dataset" in element;

const getAnimation = (element: Element): HeroiconAnimation | null => {
  const raw = hasDataset(element)
    ? element.dataset.heroiconAnimation
    : undefined;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as HeroiconAnimation;
  } catch {
    return null;
  }
};

/**
 * Animates a server-rendered heroicon using Motion's DOM `animate()`.
 * The icon component embeds its animation spec as `data-heroicon-animation`.
 */
export const animateIcon = (element: Element) => {
  const animation = getAnimation(element);
  if (!animation) return;
  return animate(
    element,
    { [animation.prop]: animation.keyframes } as Record<string, unknown>,
    { duration: animation.duration }
  );
};

/** Returns a heroicon to its resting state. */
export const revertIcon = (element: Element) => {
  const animation = getAnimation(element);
  if (!animation) return;
  return animate(
    element,
    { [animation.prop]: neutralValue(animation.prop) } as Record<
      string,
      unknown
    >,
    { duration: 0.2 }
  );
};

/**
 * Attaches the animations of every `[data-heroicon]` element under `root`,
 * each on its `trigger`.
 * Call this once on the client after hydration.
 */
export const attachAnimations = (root: Element | Document = document): void => {
  root.querySelectorAll("[data-heroicon]").forEach((element) => {
    const { state, trigger } = hasDataset(element) ? element.dataset : {};
    // A state plays on its own, and nothing else plays the icon meanwhile.
    if (state) return;
    attachTrigger(element, (trigger as IconTrigger | undefined) ?? "hover", {
      start: () => animateIcon(element),
      stop: () => revertIcon(element),
    });
  });
};
