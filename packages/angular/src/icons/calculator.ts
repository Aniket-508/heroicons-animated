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
  selector: "ha-calculator",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'calculator'",
    role: "img",
  },
  animations: [
    trigger("heroicon", [
      transition("normal => animate", [
        animate("200ms ease-in-out", keyframes([
          style({ transform: "scale(1)", offset: 0 }),
          style({ transform: "scale(1.5)", offset: 0.5 }),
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
      <path d="M12 2.25C10.108 2.25 8.24156 2.35947 6.40668 2.57241C5.30608 2.70014 4.5 3.649 4.5 4.75699V19.5C4.5 20.7426 5.50736 21.75 6.75 21.75H17.25C18.4926 21.75 19.5 20.7426 19.5 19.5V4.75699C19.5 3.649 18.6939 2.70014 17.5933 2.57241C15.7584 2.35947 13.892 2.25 12 2.25Z" />
      <path d="M8.25 6H15.75V8.25H8.25V6Z" />
      <path d="M8.25 11.25H8.2575V11.2575H8.25V11.25Z" />
      <path d="M10.7476 11.25H10.7551V11.2575H10.7476V11.25Z" />
      <path d="M13.2524 13.5H13.2599V13.5075H13.2524V13.5Z" />
      <path d="M8.25 15.75H8.2575V15.7575H8.25V15.75Z" />
      <path d="M15.75 11.25H15.7575V11.2575H15.75V11.25Z" />
      <path d="M10.7476 18H10.7551V18.0075H10.7476V18Z" />
      <path d="M8.25 13.5H8.2575V13.5075H8.25V13.5Z" />
      <path d="M8.25 18H8.2575V18.0075H8.25V18Z" />
      <path d="M10.7476 13.5H10.7551V13.5075H10.7476V13.5Z" />
      <path d="M10.7476 15.75H10.7551V15.7575H10.7476V15.75Z" />
      <path d="M13.2524 11.25H13.2599V11.2575H13.2524V11.25Z" />
      <path d="M13.2524 15.75H13.2599V15.7575H13.2524V15.75Z" />
      <path d="M13.2524 18H13.2599V18.0075H13.2524V18Z" />
      <path d="M15.75 13.5H15.7575V13.5075H15.75V13.5Z" />
      <path d="M15.75 15.75V18" />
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
      <path d="M12 2.25C10.108 2.25 8.24156 2.35947 6.40668 2.57241C5.30608 2.70014 4.5 3.649 4.5 4.75699V19.5C4.5 20.7426 5.50736 21.75 6.75 21.75H17.25C18.4926 21.75 19.5 20.7426 19.5 19.5V4.75699C19.5 3.649 18.6939 2.70014 17.5933 2.57241C15.7584 2.35947 13.892 2.25 12 2.25Z" />
      <path d="M8.25 6H15.75V8.25H8.25V6Z" />
      <path d="M8.25 11.25H8.2575V11.2575H8.25V11.25Z" />
      <path d="M10.7476 11.25H10.7551V11.2575H10.7476V11.25Z" />
      <path d="M13.2524 13.5H13.2599V13.5075H13.2524V13.5Z" />
      <path d="M8.25 15.75H8.2575V15.7575H8.25V15.75Z" />
      <path d="M15.75 11.25H15.7575V11.2575H15.75V11.25Z" />
      <path d="M10.7476 18H10.7551V18.0075H10.7476V18Z" />
      <path d="M8.25 13.5H8.2575V13.5075H8.25V13.5Z" />
      <path d="M8.25 18H8.2575V18.0075H8.25V18Z" />
      <path d="M10.7476 13.5H10.7551V13.5075H10.7476V13.5Z" />
      <path d="M10.7476 15.75H10.7551V15.7575H10.7476V15.75Z" />
      <path d="M13.2524 11.25H13.2599V11.2575H13.2524V11.25Z" />
      <path d="M13.2524 15.75H13.2599V15.7575H13.2524V15.75Z" />
      <path d="M13.2524 18H13.2599V18.0075H13.2524V18Z" />
      <path d="M15.75 13.5H15.7575V13.5075H15.75V13.5Z" />
      <path d="M15.75 15.75V18" />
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
        animation: heroicon-calculator 0.2s ease-in-out;
      }

      @keyframes heroicon-calculator {
          0% { transform: scale(1); }
          50% { transform: scale(1.5); }
          100% { transform: scale(1); }
      }
    `,
  ],
})
export class CalculatorIcon {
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
