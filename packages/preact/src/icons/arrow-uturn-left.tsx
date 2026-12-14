import type { JSX } from "preact";
import { useRef } from "preact/hooks";
import { cn } from "@/lib/utils";

export interface ArrowUturnLeftIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ArrowUturnLeftIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
}

const PROP = "x";
const KEYFRAMES = [0,-1.5,0];
const DURATION = 0.45;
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

const ArrowUturnLeftIcon = ({
  className,
  size = 28,
  mode = "css",
  onMouseEnter,
  onMouseLeave,
  ...props
}: ArrowUturnLeftIconProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  const run = (state: "animate" | "normal") => {
    if (mode !== "motion" || !svgRef.current) return;
    runMotion(svgRef.current, state);
  };

  const handleMouseEnter = (event: JSX.TargetedMouseEvent<HTMLDivElement>) => {
    run("animate");
    onMouseEnter?.(event);
  };

  const handleMouseLeave = (event: JSX.TargetedMouseEvent<HTMLDivElement>) => {
    run("normal");
    onMouseLeave?.(event);
  };

  return (
    <div
      className={cn("heroicon", `heroicon-arrow-uturn-left`, className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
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
        <path d="M3 9h12a6 6 0 0 1 0 12h-3" />
        <path d="M9 15 3 9m0 0 6-6" />
      </svg>
    </div>
  );
};

ArrowUturnLeftIcon.displayName = "ArrowUturnLeftIcon";

export { ArrowUturnLeftIcon };
