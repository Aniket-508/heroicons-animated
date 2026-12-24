import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  signal,
  viewChild,
} from "@angular/core";
import type { ElementRef } from "@angular/core";
import {
  animate,
  keyframes,
  style,
  transition,
  trigger,
} from "@angular/animations";

import { injectStateDrawing } from "../inject-state-drawing.js";
import type { IconState } from "../icon-state.js";
import { injectIconTrigger } from "../inject-icon-trigger.js";
import type { IconTrigger } from "../icon-trigger.js";
import { states } from "../states/code-bracket.js";

@Component({
  selector: "ha-code-bracket",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'code-bracket'",
    role: "img",
  },
  animations: [
    trigger("heroicon", [
      transition("normal => animate", [
        animate("600ms ease-in-out", keyframes([
          style({ opacity: 0, offset: 0 }),
          style({ opacity: 1, offset: 1 }),
        ])),
      ]),
      transition("animate => normal", [
        animate("200ms ease-in-out", style({ opacity: 1 })),
      ]),
    ]),
  ],
  template: `@if (state() !== "idle") {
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
  >
    <g #drawing></g>
  </svg>
} @else if (mode() === "motion") {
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
      <path d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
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
      <path d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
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
        animation: heroicon-code-bracket 0.6s ease-in-out;
      }

      @keyframes heroicon-code-bracket {
          0% { opacity: 0; }
          100% { opacity: 1; }
      }
    `,
  ],
})
export class CodeBracketIcon {
  readonly color = input("currentColor");
  readonly size = input(28);
  readonly strokeWidth = input(1.5);
  readonly animate = input(false);
  readonly mode = input<"css" | "motion">("css");
  /** What plays the icon by itself. */
  readonly trigger = input<IconTrigger>("hover");
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  readonly state = input<IconState>("idle");

  private readonly drawing = viewChild<ElementRef<SVGGElement>>("drawing");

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
      },
      () => this.state() !== "idle"
    );
    injectStateDrawing(this.drawing, states, this.state);
  }
}
