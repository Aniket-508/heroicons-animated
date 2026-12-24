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
  selector: "ha-exclamation-circle",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'exclamation-circle'",
    role: "img",
  },
  animations: [
    trigger("heroicon", [
      transition("normal => animate", [
        animate("800ms ease-in-out", keyframes([
          style({ transform: "scale(1)", offset: 0 }),
          style({ transform: "scale(1.1)", offset: 0.5 }),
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
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      <path d="M12 9v3.75" />
      <path d="M12 15.75h.008v.008H12v-.008Z" />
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
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      <path d="M12 9v3.75" />
      <path d="M12 15.75h.008v.008H12v-.008Z" />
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
        animation: heroicon-exclamation-circle 0.8s ease-in-out;
      }

      @keyframes heroicon-exclamation-circle {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
      }
    `,
  ],
})
export class ExclamationCircleIcon {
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
