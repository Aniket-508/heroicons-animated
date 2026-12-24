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
import { states } from "../states/chat-bubble-left-ellipsis.js";

@Component({
  selector: "ha-chat-bubble-left-ellipsis",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'chat-bubble-left-ellipsis'",
    role: "img",
  },
  animations: [
    trigger("heroicon", [
      transition("normal => animate", [
        animate("1500ms ease-in-out", keyframes([
          style({ opacity: 1, offset: 0 }),
          style({ opacity: 0, offset: 0.1429 }),
          style({ opacity: 0, offset: 0.2857 }),
          style({ opacity: 1, offset: 0.4286 }),
          style({ opacity: 1, offset: 0.5714 }),
          style({ opacity: 0, offset: 0.7143 }),
          style({ opacity: 0, offset: 0.8571 }),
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
      <path d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M12.75 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M16.875 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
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
      <path d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M12.75 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M16.875 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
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
        animation: heroicon-chat-bubble-left-ellipsis 1.5s ease-in-out;
      }

      @keyframes heroicon-chat-bubble-left-ellipsis {
          0% { opacity: 1; }
          14% { opacity: 0; }
          29% { opacity: 0; }
          43% { opacity: 1; }
          57% { opacity: 1; }
          71% { opacity: 0; }
          86% { opacity: 0; }
          100% { opacity: 1; }
      }
    `,
  ],
})
export class ChatBubbleLeftEllipsisIcon {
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
