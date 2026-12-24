import type { IconState } from "./icon-state";
import { iconStates } from "./states";

const idleDrawings = new WeakMap<Element, string>();

/**
 * Shows an icon's `<svg>` in a state: waiting, working, failed or done, or idle
 * again. The icon is read from `data-heroicon`, which `createIcons` sets. While
 * it isn't idle, nothing else plays it.
 */
export const setIconState = (
  element: HTMLElement | SVGElement,
  state: IconState
): void => {
  const name = element.dataset.heroicon ?? "";
  const drawings = iconStates[name];
  if (!drawings) {
    console.warn(`Icon "${name}" has no states.`);
    return;
  }
  const idle = idleDrawings.get(element) ?? element.innerHTML;
  idleDrawings.set(element, idle);
  if (state === "idle") {
    delete element.dataset.state;
    element.innerHTML = idle;
    return;
  }
  element.dataset.state = state;
  element.innerHTML = drawings[state];
};
