import type { JSX } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { attachTrigger } from "@/icon-trigger";
import type { IconTrigger } from "@/icon-trigger";
import { cn } from "@/lib/utils";

export interface PrinterIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface PrinterIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
  /** Plays the icon while true. */
  animate?: boolean;
  /** What plays the icon by itself. */
  trigger?: IconTrigger;
}

const PROP = "y";
const KEYFRAMES = [0,1.7,0];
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

const PrinterIcon = ({
  className,
  size = 28,
  mode = "css",
  animate = false,
  trigger = "hover",
  ...props
}: PrinterIconProps) => {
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
      className={cn("heroicon", mode === "css" && "heroicon-printer", className)}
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
        <path d="M6 13.9253C6.23939 13.8911 6.47944 13.8589 6.72012 13.8287C8.44957 13.6118 10.2117 13.5 12 13.5C13.7883 13.5 15.5504 13.6118 17.2799 13.8287C17.5206 13.8589 17.7606 13.8911 18 13.9253M17.6591 18H18.75C19.9926 18 21 16.9926 21 15.75V9.45569C21 8.37475 20.2321 7.44082 19.1631 7.28086C18.5293 7.18604 17.8916 7.10361 17.25 7.03381M6.34091 18H5.25C4.00736 18 3 16.9926 3 15.75V9.45569C3 8.37475 3.7679 7.44082 4.83694 7.28086C5.47066 7.18604 6.10843 7.10361 6.75 7.03381M17.25 7.03381C15.5258 6.84625 13.7741 6.75 12 6.75C10.2259 6.75 8.47423 6.84625 6.75 7.03381M17.25 7.03381V3.375C17.25 2.75368 16.7463 2.25 16.125 2.25H7.875C7.25368 2.25 6.75 2.75368 6.75 3.375V7.03381M18 10.5H18.0075V10.5075H18V10.5ZM15 10.5H15.0075V10.5075H15V10.5Z" />
        <path d="M6.72012 13.8287L6.34091 18L6.11153 20.5231C6.05164 21.182 6.57038 21.75 7.23191 21.75H16.7681C17.4296 21.75 17.9484 21.182 17.8885 20.5231L17.6591 18L17.2799 13.8287" />
      </svg>
    </div>
  );
};

PrinterIcon.displayName = "PrinterIcon";

export { PrinterIcon };
