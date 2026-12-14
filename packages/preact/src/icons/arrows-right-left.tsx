import type { JSX } from "preact";
import { useRef } from "preact/hooks";
import { cn } from "@/lib/utils";

export interface ArrowsRightLeftIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ArrowsRightLeftIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
}

const PROP = "translateX";
const KEYFRAMES = [0,-2,0];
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

const ArrowsRightLeftIcon = ({
  className,
  size = 28,
  mode = "css",
  onMouseEnter,
  onMouseLeave,
  ...props
}: ArrowsRightLeftIconProps) => {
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
      className={cn("heroicon", `heroicon-arrows-right-left`, className)}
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
        <path d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5" />
        <path d="M16.5 3L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    </div>
  );
};

ArrowsRightLeftIcon.displayName = "ArrowsRightLeftIcon";

export { ArrowsRightLeftIcon };
