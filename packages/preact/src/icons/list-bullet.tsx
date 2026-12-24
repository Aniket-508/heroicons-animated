import type { JSX } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { attachTrigger } from "@/icon-trigger";
import type { IconTrigger } from "@/icon-trigger";
import { cn } from "@/lib/utils";

export interface ListBulletIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ListBulletIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
  /** Plays the icon while true. */
  animate?: boolean;
  /** What plays the icon by itself. */
  trigger?: IconTrigger;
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

const ListBulletIcon = ({
  className,
  size = 28,
  mode = "css",
  animate = false,
  trigger = "hover",
  ...props
}: ListBulletIconProps) => {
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
      className={cn("heroicon", mode === "css" && "heroicon-list-bullet", className)}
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
        <path d="M3.75 6.75H3.7575V6.7575H3.75V6.75ZM4.125 6.75C4.125 6.95711 3.95711 7.125 3.75 7.125C3.54289 7.125 3.375 6.95711 3.375 6.75C3.375 6.54289 3.54289 6.375 3.75 6.375C3.95711 6.375 4.125 6.54289 4.125 6.75Z" />
        <path d="M8.25 6.75H20.25" />
        <path d="M3.75 12H3.7575V12.0075H3.75V12ZM4.125 12C4.125 12.2071 3.95711 12.375 3.75 12.375C3.54289 12.375 3.375 12.2071 3.375 12C3.375 11.7929 3.54289 11.625 3.75 11.625C3.95711 11.625 4.125 11.7929 4.125 12Z" />
        <path d="M8.25 12H20.25" />
        <path d="M3.75 17.25H3.7575V17.2575H3.75V17.25ZM4.125 17.25C4.125 17.4571 3.95711 17.625 3.75 17.625C3.54289 17.625 3.375 17.4571 3.375 17.25C3.375 17.0429 3.54289 16.875 3.75 16.875C3.95711 16.875 4.125 17.0429 4.125 17.25Z" />
        <path d="M8.25 17.25H20.25" />
      </svg>
    </div>
  );
};

ListBulletIcon.displayName = "ListBulletIcon";

export { ListBulletIcon };
