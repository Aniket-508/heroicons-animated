import type { JSX } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import type { IconState } from "@/icon-state";
import { attachTrigger } from "@/icon-trigger";
import type { IconTrigger } from "@/icon-trigger";
import { cn } from "@/lib/utils";
import { states } from "@/states/cloud-arrow-down";

export interface CloudArrowDownIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CloudArrowDownIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
  /** Plays the icon while true. */
  animate?: boolean;
  /** What plays the icon by itself. */
  trigger?: IconTrigger;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
}

const PROP = "translateY";
const KEYFRAMES = [0,2,0];
const DURATION = 0.5;
const NEUTRAL = 0;

// motion is an optional peer, needed only in motion mode: load it on demand.
const runMotion = async (svg: SVGSVGElement, state: "animate" | "normal") => {
  const { animate } = await import("motion");
  const values =
    state === "animate" ? { [PROP]: KEYFRAMES } : { [PROP]: NEUTRAL };
  animate(svg, values, {
    duration: state === "animate" ? DURATION : 0.2,
  });
};

const CloudArrowDownIcon = ({
  className,
  size = 28,
  mode = "css",
  animate = false,
  trigger = "hover",
  state = "idle",
  ...props
}: CloudArrowDownIconProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const isActive = state !== "idle";
  const plays = !isActive && (animate || isPlaying);

  // In CSS mode the stylesheet plays hover and mount by itself.
  const isStyled = mode === "css" && trigger !== "click";
  useEffect(() => {
    if (isActive || isStyled || !rootRef.current) return;
    return attachTrigger(rootRef.current, trigger, {
      start: () => setIsPlaying(true),
      stop: () => setIsPlaying(false),
    });
  }, [isActive, isStyled, trigger]);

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
      className={cn("heroicon", mode === "css" && "heroicon-cloud-arrow-down", className)}
      data-playing={plays ? "" : undefined}
      data-state={isActive ? state : undefined}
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
        {state === "idle" ? (
          <>
        <path d="M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
        <path d="M12 9.75v6.75m0 0-3-3m3 3 3-3" />
          </>
        ) : (
          <g dangerouslySetInnerHTML={{ __html: states[state] }} />
        )}
      </svg>
    </div>
  );
};

CloudArrowDownIcon.displayName = "CloudArrowDownIcon";

export { CloudArrowDownIcon };
