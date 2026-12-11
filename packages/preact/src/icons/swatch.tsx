import type { JSX } from "preact";
import { useRef } from "preact/hooks";
import { cn } from "@/lib/utils";

export interface SwatchIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface SwatchIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
}

const PROP = "rotate";
const KEYFRAMES = [0,15,0];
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

const SwatchIcon = ({
  className,
  size = 28,
  mode = "css",
  onMouseEnter,
  onMouseLeave,
  ...props
}: SwatchIconProps) => {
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
      className={cn("heroicon", `heroicon-swatch`, className)}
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
        <path d="M4.09835 19.9017C5.56282 21.3661 7.93719 21.3661 9.40165 19.9017L15.8033 13.5M6.75 21C4.67893 21 3 19.3211 3 17.25V4.125C3 3.50368 3.50368 3 4.125 3H9.375C9.99632 3 10.5 3.50368 10.5 4.125V8.1967M6.75 21C8.82107 21 10.5 19.3211 10.5 17.25V8.1967M6.75 21H19.875C20.4963 21 21 20.4963 21 19.875V14.625C21 14.0037 20.4963 13.5 19.875 13.5H15.8033M10.5 8.1967L13.3791 5.31757C13.8185 4.87823 14.5308 4.87823 14.9701 5.31757L18.6824 9.02988C19.1218 9.46922 19.1218 10.1815 18.6824 10.6209L15.8033 13.5M6.75 17.25H6.7575V17.2575H6.75V17.25Z" />
      </svg>
    </div>
  );
};

SwatchIcon.displayName = "SwatchIcon";

export { SwatchIcon };
