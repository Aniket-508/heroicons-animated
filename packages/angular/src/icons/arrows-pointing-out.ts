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
  selector: "ha-arrows-pointing-out",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'arrows-pointing-out'",
    role: "img",
  },
  animations: [
    trigger("heroicon", [
      transition("normal => animate", [
        animate("500ms ease-in-out", keyframes([
          style({ transform: "translateX(0px)", offset: 0 }),
          style({ transform: "translateX(-2px)", offset: 0.5 }),
          style({ transform: "translateX(0px)", offset: 1 }),
        ])),
      ]),
      transition("animate => normal", [
        animate("200ms ease-in-out", style({ transform: "translateX(0px)" })),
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
      <path d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9" />
      <path d="M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15" />
      <path d="M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9" />
      <path d="M20.25 20.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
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
      <path d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9" />
      <path d="M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15" />
      <path d="M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9" />
      <path d="M20.25 20.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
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
        animation: heroicon-arrows-pointing-out 0.5s ease-in-out;
      }

      @keyframes heroicon-arrows-pointing-out {
          0% { transform: translateX(0px); }
          50% { transform: translateX(-2px); }
          100% { transform: translateX(0px); }
      }
    `,
  ],
})
export class ArrowsPointingOutIcon {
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
