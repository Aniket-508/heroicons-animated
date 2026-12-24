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
  selector: "ha-sun",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'sun'",
    role: "img",
  },
  animations: [
    trigger("heroicon", [
      transition("normal => animate", [
        animate("300ms ease-in-out", keyframes([
          style({ opacity: 0, offset: 0 }),
          style({ opacity: 1, offset: 1 }),
        ])),
      ]),
      transition("animate => normal", [
        animate("200ms ease-in-out", style({ opacity: 1 })),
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
      <circle cx="12" cy="12" r="3.75" />
      <path d="M12 3V5.25" />
      <path d="M18.364 5.63604L16.773 7.22703" />
      <path d="M21 12H18.75" />
      <path d="M18.364 18.364L16.773 16.773" />
      <path d="M12 18.75V21" />
      <path d="M7.22703 16.773L5.63604 18.364" />
      <path d="M5.25 12H3" />
      <path d="M7.22703 7.22703L5.63604 5.63604" />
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
      <circle cx="12" cy="12" r="3.75" />
      <path d="M12 3V5.25" />
      <path d="M18.364 5.63604L16.773 7.22703" />
      <path d="M21 12H18.75" />
      <path d="M18.364 18.364L16.773 16.773" />
      <path d="M12 18.75V21" />
      <path d="M7.22703 16.773L5.63604 18.364" />
      <path d="M5.25 12H3" />
      <path d="M7.22703 7.22703L5.63604 5.63604" />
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
        animation: heroicon-sun 0.3s ease-in-out;
      }

      @keyframes heroicon-sun {
          0% { opacity: 0; }
          100% { opacity: 1; }
      }
    `,
  ],
})
export class SunIcon {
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
