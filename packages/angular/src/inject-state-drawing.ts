import { effect } from "@angular/core";
import type { ElementRef, Signal } from "@angular/core";

import type { IconState, IconStateDrawings } from "./icon-state.js";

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
      // Angular's server DOM has no `innerHTML` on SVG elements, and no `append`.
      const parser = element.ownerDocument.createElement("div");
      parser.innerHTML = `<svg>${states[shown]}</svg>`;
      element.textContent = "";
      const drawing = parser.firstChild;
      let node = drawing?.firstChild;
      while (node) {
        // oxlint-disable-next-line unicorn/prefer-dom-node-append -- see above
        element.appendChild(node);
        node = drawing?.firstChild;
      }
    }
  });
};
