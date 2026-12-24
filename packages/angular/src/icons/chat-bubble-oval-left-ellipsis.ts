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
  selector: "ha-chat-bubble-oval-left-ellipsis",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'chat-bubble-oval-left-ellipsis'",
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
      <path d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M12.75 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M16.875 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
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
      <path d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M12.75 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M16.875 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
      <path d="M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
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
        animation: heroicon-chat-bubble-oval-left-ellipsis 1.5s ease-in-out;
      }

      @keyframes heroicon-chat-bubble-oval-left-ellipsis {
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
export class ChatBubbleOvalLeftEllipsisIcon {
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
