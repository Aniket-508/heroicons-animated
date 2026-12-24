import { effect } from "@angular/core";
import type { ElementRef, Signal } from "@angular/core";

import type { IconState, IconStateDrawings } from "./icon-state";

/**
 * Draws an icon's state in the group its template keeps for it. Set on the
 * element, as a template's `[innerHTML]` would drop the SVG.
 */
export const injectStateDrawing = (
  group: Signal<ElementRef<SVGGElement> | undefined>,
  states: IconStateDrawings,
  state: Signal<IconState>
): void => {
  effect(() => {
    const element = group()?.nativeElement;
    const shown = state();
    if (element && shown !== "idle") {
      element.innerHTML = states[shown];
    }
  });
};
