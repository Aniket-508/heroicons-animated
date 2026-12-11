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

@Component({
  selector: "ha-arrows-pointing-in",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'arrows-pointing-in'",
    role: "img",
    "(mouseenter)": "onMouseEnter()",
    "(mouseleave)": "onMouseLeave()",
  },
  animations: [
    trigger("heroicon", [
      transition("normal => animate", [
        animate("500ms ease-in-out", keyframes([
          style({ transform: "translateX(0px)", offset: 0 }),
          style({ transform: "translateX(2px)", offset: 0.5 }),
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
    [@heroicon]="state()"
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
      <path d="M9 9V4.5M9 9H4.5M9 9 3.75 3.75" />
      <path d="M9 15v4.5M9 15H4.5M9 15l-5.25 5.25" />
      <path d="M15 9h4.5M15 9V4.5M15 9l5.25-5.25" />
      <path d="M15 15h4.5M15 15v4.5m0-4.5 5.25 5.25" />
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
      <path d="M9 9V4.5M9 9H4.5M9 9 3.75 3.75" />
      <path d="M9 15v4.5M9 15H4.5M9 15l-5.25 5.25" />
      <path d="M15 9h4.5M15 9V4.5M15 9l5.25-5.25" />
      <path d="M15 15h4.5M15 15v4.5m0-4.5 5.25 5.25" />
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
        animation: heroicon-arrows-pointing-in 0.5s ease-in-out;
      }

      @keyframes heroicon-arrows-pointing-in {
          0% { transform: translateX(0px); }
          50% { transform: translateX(2px); }
          100% { transform: translateX(0px); }
      }
    `,
  ],
})
export class ArrowsPointingInIcon {
  readonly color = input("currentColor");
  readonly size = input(28);
  readonly strokeWidth = input(1.5);
  readonly animate = input(false);
  readonly mode = input<"css" | "motion">("css");

  protected isHovered = signal(false);
  protected state = computed(() =>
    this.mode() === "motion" && (this.animate() || this.isHovered())
      ? "animate"
      : "normal"
  );
  protected shouldAnimate = computed(() =>
    this.mode() === "css" && (this.animate() || this.isHovered())
  );

  onMouseEnter() {
    this.isHovered.set(true);
  }

  onMouseLeave() {
    this.isHovered.set(false);
  }
}
