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
  selector: "ha-cursor-arrow-rays",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'cursor-arrow-rays'",
    role: "img",
  },
  animations: [
    trigger("heroicon", [
      transition("normal => animate", [
        animate("1000ms ease-in-out", keyframes([
          style({ transform: "translateX(0px)", offset: 0 }),
          style({ transform: "translateX(0px)", offset: 0.3333 }),
          style({ transform: "translateX(-3px)", offset: 0.6667 }),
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
      <path d="M15.0423 21.6718L13.6835 16.6007M13.6835 16.6007L11.1741 18.826L11.7425 9.35623L16.9697 17.2731L13.6835 16.6007Z" />
      <path d="M12 2.25V4.5" />
      <path d="M17.8336 4.66637L16.2426 6.25736" />
      <path d="M20.25 10.5H18" />
      <path d="M7.75736 14.7426L6.16637 16.3336" />
      <path d="M6 10.5H3.75" />
      <path d="M7.75736 6.25736L6.16637 4.66637" />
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
      <path d="M15.0423 21.6718L13.6835 16.6007M13.6835 16.6007L11.1741 18.826L11.7425 9.35623L16.9697 17.2731L13.6835 16.6007Z" />
      <path d="M12 2.25V4.5" />
      <path d="M17.8336 4.66637L16.2426 6.25736" />
      <path d="M20.25 10.5H18" />
      <path d="M7.75736 14.7426L6.16637 16.3336" />
      <path d="M6 10.5H3.75" />
      <path d="M7.75736 6.25736L6.16637 4.66637" />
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
        animation: heroicon-cursor-arrow-rays 1s ease-in-out;
      }

      @keyframes heroicon-cursor-arrow-rays {
          0% { transform: translateX(0px); }
          33% { transform: translateX(0px); }
          67% { transform: translateX(-3px); }
          100% { transform: translateX(0px); }
      }
    `,
  ],
})
export class CursorArrowRaysIcon {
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
