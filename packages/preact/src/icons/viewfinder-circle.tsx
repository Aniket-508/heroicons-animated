import type { JSX } from "preact";
import { useRef } from "preact/hooks";
import { cn } from "@/lib/utils";

export interface ViewfinderCircleIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ViewfinderCircleIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
}

const PROP = "scale";
const KEYFRAMES = [1,1.06,1];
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

const ViewfinderCircleIcon = ({
  className,
  size = 28,
  mode = "css",
  onMouseEnter,
  onMouseLeave,
  ...props
}: ViewfinderCircleIconProps) => {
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
      className={cn("heroicon", `heroicon-viewfinder-circle`, className)}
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
        <path d="M7.5 3.75H6C4.75736 3.75 3.75 4.75736 3.75 6V7.5" />
        <path d="M16.5 3.75H18C19.2426 3.75 20.25 4.75736 20.25 6V7.5" />
        <path d="M20.25 16.5V18C20.25 19.2426 19.2426 20.25 18 20.25H16.5" />
        <path d="M7.5 20.25H6C4.75736 20.25 3.75 19.2426 3.75 18V16.5" />
        <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" />
      </svg>
    </div>
  );
};

ViewfinderCircleIcon.displayName = "ViewfinderCircleIcon";

export { ViewfinderCircleIcon };
