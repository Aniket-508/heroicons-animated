import type { JSX } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import type { IconState } from "@/icon-state";
import { attachTrigger } from "@/icon-trigger";
import type { IconTrigger } from "@/icon-trigger";
import { cn } from "@/lib/utils";
import { states } from "@/states/cpu-chip";

export interface CpuChipIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface CpuChipIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
  /** Plays the icon while true. */
  animate?: boolean;
  /** What plays the icon by itself. */
  trigger?: IconTrigger;
  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  state?: IconState;
}

const PROP = "opacity";
const KEYFRAMES = [1,0.8,1];
const DURATION = 0.4;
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

const CpuChipIcon = ({
  className,
  size = 28,
  mode = "css",
  animate = false,
  trigger = "hover",
  state = "idle",
  ...props
}: CpuChipIconProps) => {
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
      className={cn("heroicon", mode === "css" && "heroicon-cpu-chip", className)}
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
        <path d="M8.25 3V4.5" />
        <path d="M12 3V4.5" />
        <path d="M15.75 3V4.5" />
        <path d="M4.5 8.25H3" />
        <path d="M4.5 12H3" />
        <path d="M4.5 15.75H3" />
        <path d="M21 8.25H19.5" />
        <path d="M21 12H19.5" />
        <path d="M21 15.75H19.5" />
        <path d="M8.25 19.5V21" />
        <path d="M12 19.5V21" />
        <path d="M15.75 19.5V21" />
        <path d="M6.75 19.5H17.25C18.4926 19.5 19.5 18.4926 19.5 17.25V6.75C19.5 5.50736 18.4926 4.5 17.25 4.5H6.75C5.50736 4.5 4.5 5.50736 4.5 6.75V17.25C4.5 18.4926 5.50736 19.5 6.75 19.5ZM7.5 7.5H16.5V16.5H7.5V7.5Z" />
          </>
        ) : (
          <g dangerouslySetInnerHTML={{ __html: states[state] }} />
        )}
      </svg>
    </div>
  );
};

CpuChipIcon.displayName = "CpuChipIcon";

export { CpuChipIcon };
