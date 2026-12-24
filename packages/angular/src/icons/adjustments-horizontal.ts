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
  selector: "ha-adjustments-horizontal",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'adjustments-horizontal'",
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
      <line x1="10.5" x2="20.25" y1="6" y2="6" />
      <line x1="3.75" x2="7.5" y1="6" y2="6" />
      <circle cx="9" cy="6" fill="none" r="1.5" />
      <line x1="16.5" x2="20.25" y1="12" y2="12" />
      <line x1="3.75" x2="13.5" y1="12" y2="12" />
      <circle cx="15" cy="12" fill="none" r="1.5" />
      <line x1="10.5" x2="20.25" y1="18" y2="18" />
      <line x1="3.75" x2="7.5" y1="18" y2="18" />
      <circle cx="9" cy="18" fill="none" r="1.5" />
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
      <line x1="10.5" x2="20.25" y1="6" y2="6" />
      <line x1="3.75" x2="7.5" y1="6" y2="6" />
      <circle cx="9" cy="6" fill="none" r="1.5" />
      <line x1="16.5" x2="20.25" y1="12" y2="12" />
      <line x1="3.75" x2="13.5" y1="12" y2="12" />
      <circle cx="15" cy="12" fill="none" r="1.5" />
      <line x1="10.5" x2="20.25" y1="18" y2="18" />
      <line x1="3.75" x2="7.5" y1="18" y2="18" />
      <circle cx="9" cy="18" fill="none" r="1.5" />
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
        animation: heroicon-adjustments-horizontal 0.4s ease-in-out;
      }

      @keyframes heroicon-adjustments-horizontal {
          0% { transform: scale(1); }
          50% { transform: scale(1.06); }
          100% { transform: scale(1); }
      }
    `,
  ],
})
export class AdjustmentsHorizontalIcon {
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
