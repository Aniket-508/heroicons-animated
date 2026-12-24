import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  signal,
} from "@angular/core";
import {
  animate,
  keyframes,
  style,
  transition,
  trigger,
} from "@angular/animations";

import { injectIconTrigger } from "../inject-icon-trigger.js";
import type { IconTrigger } from "../icon-trigger.js";

@Component({
  selector: "ha-adjustments-vertical",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'adjustments-vertical'",
    role: "img",
  },
  animations: [
    trigger("heroicon", [
      transition("normal => animate", [
        animate("400ms ease-in-out", keyframes([
          style({ transform: "scale(1)", offset: 0 }),
          style({ transform: "scale(1.06)", offset: 0.5 }),
          style({ transform: "scale(1)", offset: 1 }),
        ])),
      ]),
      transition("animate => normal", [
        animate("200ms ease-in-out", style({ transform: "scale(1)" })),
      ]),
    ]),
  ],
  template: `@if (mode() === "motion") {
  <svg
    [@heroicon]="motionState()"
    xmlns="http://www.w3.org/2000/svg"
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      [attr.stroke]="color()"
      [attr.stroke-width]="strokeWidth()"
      stroke-linecap="round"
      stroke-linejoin="round"
    class="icon-svg"
  >
      <line x1="6" x2="6" y1="3.75" y2="13.5" />
      <line x1="6" x2="6" y1="16.5" y2="20.25" />
      <circle cx="6" cy="15" fill="none" r="1.5" />
      <line x1="12" x2="12" y1="3.75" y2="7.5" />
      <line x1="12" x2="12" y1="10.5" y2="20.25" />
      <circle cx="12" cy="9" fill="none" r="1.5" />
      <line x1="18" x2="18" y1="3.75" y2="13.5" />
      <line x1="18" x2="18" y1="16.5" y2="20.25" />
      <circle cx="18" cy="15" fill="none" r="1.5" />
  </svg>
} @else {
  <svg
    xmlns="http://www.w3.org/2000/svg"
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      [attr.stroke]="color()"
      [attr.stroke-width]="strokeWidth()"
      stroke-linecap="round"
      stroke-linejoin="round"
    class="icon-svg"
    [class.animate]="shouldAnimate()"
  >
      <line x1="6" x2="6" y1="3.75" y2="13.5" />
      <line x1="6" x2="6" y1="16.5" y2="20.25" />
      <circle cx="6" cy="15" fill="none" r="1.5" />
      <line x1="12" x2="12" y1="3.75" y2="7.5" />
      <line x1="12" x2="12" y1="10.5" y2="20.25" />
      <circle cx="12" cy="9" fill="none" r="1.5" />
      <line x1="18" x2="18" y1="3.75" y2="13.5" />
      <line x1="18" x2="18" y1="16.5" y2="20.25" />
      <circle cx="18" cy="15" fill="none" r="1.5" />
  </svg>
}`,
  styles: [
    `
      :host {
        display: inline-block;
      }

      .icon-svg {
        transform-box: fill-box;
        transform-origin: center;
      }

      .icon-svg.animate {
        animation: heroicon-adjustments-vertical 0.4s ease-in-out;
      }

      @keyframes heroicon-adjustments-vertical {
          0% { transform: scale(1); }
          50% { transform: scale(1.06); }
          100% { transform: scale(1); }
      }
    `,
  ],
})
export class AdjustmentsVerticalIcon {
  readonly color = input("currentColor");
  readonly size = input(28);
  readonly strokeWidth = input(1.5);
  readonly animate = input(false);
  readonly mode = input<"css" | "motion">("css");
  /** What plays the icon by itself. */
  readonly trigger = input<IconTrigger>("hover");

  protected isPlaying = signal(false);
  protected motionState = computed(() =>
    this.mode() === "motion" && (this.animate() || this.isPlaying())
      ? "animate"
      : "normal"
  );
  protected shouldAnimate = computed(() =>
    this.mode() === "css" && (this.animate() || this.isPlaying())
  );

  constructor() {
    injectIconTrigger(
      this.trigger,
      {
        start: () => this.isPlaying.set(true),
        stop: () => this.isPlaying.set(false),
      }
    );
  }
}
