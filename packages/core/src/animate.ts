import { animate } from "motion";

import { animations } from "./icons";
import { toPascalCase } from "./replace-element";
import type { IconAnimation } from "./types";

const neutralValue = (prop: string): number =>
  prop === "scale" || prop === "opacity" || prop === "pathLength" ? 1 : 0;

/**
 * Animates a single icon element using Motion's DOM `animate()`.
 */
export const animateIcon = (element: Element, name: string) => {
  const animation: IconAnimation | undefined = animations[toPascalCase(name)];
  if (!animation) return;
  return animate(
    element,
    { [animation.prop]: animation.keyframes } as Record<string, unknown>,
    { duration: animation.duration }
  );
};

/** Returns the icon to its resting state. */
export const revertIcon = (element: Element, name: string) => {
  const animation: IconAnimation | undefined = animations[toPascalCase(name)];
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
 * Attaches hover animations to every `[data-heroicon]` element under `root`.
 */
export const attachAnimations = (root: Element | Document = document): void => {
  root
    .querySelectorAll<HTMLElement | SVGElement>("[data-heroicon]")
    .forEach((element) => {
      const name = element.dataset.heroicon;
      if (!name) return;
      element.addEventListener("mouseenter", () => animateIcon(element, name));
      element.addEventListener("mouseleave", () => revertIcon(element, name));
    });
};
