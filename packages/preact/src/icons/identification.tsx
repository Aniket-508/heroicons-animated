import type { JSX } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { attachTrigger } from "@/icon-trigger";
import type { IconTrigger } from "@/icon-trigger";
import { cn } from "@/lib/utils";

export interface IdentificationIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface IdentificationIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
  /** Plays the icon while true. */
  animate?: boolean;
  /** What plays the icon by itself. */
  trigger?: IconTrigger;
}

const PROP = "opacity";
const KEYFRAMES = [0,1];
const DURATION = 0.3;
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

const IdentificationIcon = ({
  className,
  size = 28,
  mode = "css",
  animate = false,
  trigger = "hover",
  ...props
}: IdentificationIconProps) => {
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
      className={cn("heroicon", mode === "css" && "heroicon-identification", className)}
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
        <path d="M4.5 19.5H19.5C20.7426 19.5 21.75 18.4926 21.75 17.25V6.75C21.75 5.50736 20.7426 4.5 19.5 4.5H4.5C3.25736 4.5 2.25 5.50736 2.25 6.75V17.25C2.25 18.4926 3.25736 19.5 4.5 19.5Z" />
        <path d="M15 9H18.75" />
        <path d="M15 12H18.75" />
        <path d="M15 15H18.75" />
        <path d="M10.5 9.375C10.5 10.4105 9.66053 11.25 8.625 11.25C7.58947 11.25 6.75 10.4105 6.75 9.375C6.75 8.33947 7.58947 7.5 8.625 7.5C9.66053 7.5 10.5 8.33947 10.5 9.375Z" />
        <path d="M11.7939 15.7114C10.8489 16.2147 9.77021 16.5 8.62484 16.5C7.47948 16.5 6.40074 16.2147 5.45581 15.7114C5.92986 14.4207 7.16983 13.5 8.62484 13.5C10.0799 13.5 11.3198 14.4207 11.7939 15.7114Z" />
      </svg>
    </div>
  );
};

IdentificationIcon.displayName = "IdentificationIcon";

export { IdentificationIcon };
