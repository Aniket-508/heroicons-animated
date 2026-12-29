import { jsx } from "@builder.io/qwik";
import type {
  FunctionComponent,
  QwikIntrinsicElements,
} from "@builder.io/qwik";

/** What the thing an icon stands for is doing. */
export type IconState = "idle" | "waiting" | "working" | "failed" | "done";

/** What plays an icon by itself. */
export type IconTrigger = "hover" | "mount" | "none";

export interface HeroiconData {
  name: string;
  /** The drawing, as SVG markup. */
  body: string;
  /** Its drawing in each state, for an icon that has them. */
  states?: Record<Exclude<IconState, "idle">, string>;
}

type SvgProps = Omit<
  QwikIntrinsicElements["svg"],
  "children" | "color" | "dangerouslySetInnerHTML"
>;

export interface HeroiconProps extends SvgProps {
  color?: string;
  size?: string | number;
  strokeWidth?: string | number;
  /** What plays the icon by itself. */
  trigger?: IconTrigger;
  /** What the icon shows; only the icons with states have more than idle. */
  state?: IconState;
}

/**
 * Creates an icon component from its drawing. It is an inline component: its
 * motion is CSS, so it never needs to load code in the browser.
 */
export const createHeroicon = ({
  body,
  name,
  states,
}: HeroiconData): FunctionComponent<HeroiconProps> => {
  const Heroicon = ({
    class: classes,
    color = "currentColor",
    size = 24,
    state = "idle",
    strokeWidth = 1.5,
    trigger = "hover",
    ...rest
  }: HeroiconProps) => {
    const drawing = state === "idle" ? undefined : states?.[state];
    const isNamed = rest["aria-label"] || rest["aria-labelledby"];
    return jsx("svg", {
      "aria-hidden": isNamed ? undefined : "true",
      fill: "none",
      height: size,
      role: isNamed ? "img" : undefined,
      stroke: color,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "stroke-width": strokeWidth,
      viewBox: "0 0 24 24",
      width: size,
      xmlns: "http://www.w3.org/2000/svg",
      ...rest,
      class: ["heroicon", `heroicon-${name}`, classes],
      dangerouslySetInnerHTML: drawing ?? body,
      "data-state": drawing && state,
      "data-trigger": trigger === "hover" ? undefined : trigger,
    });
  };
  return Heroicon;
};
