import type { JSX } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { attachTrigger } from "@/icon-trigger";
import type { IconTrigger } from "@/icon-trigger";
import { cn } from "@/lib/utils";

export interface CalculatorIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CalculatorIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
  /** Plays the icon while true. */
  animate?: boolean;
  /** What plays the icon by itself. */
  trigger?: IconTrigger;
}

const PROP = "scale";
const KEYFRAMES = [1,1.5,1];
const DURATION = 0.2;
const NEUTRAL = 1;

// motion is an optional peer, needed only in motion mode: load it on demand.
const runMotion = async (svg: SVGSVGElement, state: "animate" | "normal") => {
  const { animate } = await import("motion");
  const values =
    state === "animate" ? { [PROP]: KEYFRAMES } : { [PROP]: NEUTRAL };
  animate(svg, values, {
    duration: state === "animate" ? DURATION : 0.2,
  });
};

const CalculatorIcon = ({
  className,
  size = 28,
  mode = "css",
  animate = false,
  trigger = "hover",
  ...props
}: CalculatorIconProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const plays = animate || isPlaying;

  // In CSS mode the stylesheet plays hover and mount by itself.
  const isStyled = mode === "css" && trigger !== "click";
  useEffect(() => {
    if (isStyled || !rootRef.current) return;
    return attachTrigger(rootRef.current, trigger, {
      start: () => setIsPlaying(true),
      stop: () => setIsPlaying(false),
    });
  }, [isStyled, trigger]);

  useEffect(() => {
    const svg = svgRef.current;
    if (mode !== "motion" || !plays || !svg) return;
    runMotion(svg, "animate");
    return () => {
      runMotion(svg, "normal");
    };
  }, [mode, plays]);

  return (
    <div
      ref={rootRef}
      className={cn("heroicon", mode === "css" && "heroicon-calculator", className)}
      data-playing={plays ? "" : undefined}
      data-trigger={trigger === "hover" ? undefined : trigger}
      {...props}
    >
      <svg
        ref={svgRef}
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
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
    </div>
  );
};

CalculatorIcon.displayName = "CalculatorIcon";

export { CalculatorIcon };
