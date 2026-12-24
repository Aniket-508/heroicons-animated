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
  selector: "ha-building-office-2",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'building-office-2'",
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
      <path d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21" />
      <path d="M6.75 12.75h.75" />
      <path d="M6.75 9.75h.75" />
      <path d="M6.75 6.75h.75" />
      <path d="M10.5 12.75h.75" />
      <path d="M10.5 9.75h.75" />
      <path d="M10.5 6.75h.75" />
      <path d="M17.25 17h.008v.008h-.008v-.008Z" />
      <path d="M17.25 14h.008v.008h-.008v-.008Z" />
      <path d="M17.25 11h.008v.008h-.008v-.008Z" />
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
      <path d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21" />
      <path d="M6.75 12.75h.75" />
      <path d="M6.75 9.75h.75" />
      <path d="M6.75 6.75h.75" />
      <path d="M10.5 12.75h.75" />
      <path d="M10.5 9.75h.75" />
      <path d="M10.5 6.75h.75" />
      <path d="M17.25 17h.008v.008h-.008v-.008Z" />
      <path d="M17.25 14h.008v.008h-.008v-.008Z" />
      <path d="M17.25 11h.008v.008h-.008v-.008Z" />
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
        animation: heroicon-building-office-2 0.3s ease-in-out;
      }

      @keyframes heroicon-building-office-2 {
          0% { opacity: 0; }
          100% { opacity: 1; }
      }
    `,
  ],
})
export class BuildingOffice2Icon {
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
