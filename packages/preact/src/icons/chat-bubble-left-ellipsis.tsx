import type { JSX } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import type { IconState } from "@/icon-state";
import { attachTrigger } from "@/icon-trigger";
import type { IconTrigger } from "@/icon-trigger";
import { cn } from "@/lib/utils";
import { states } from "@/states/chat-bubble-left-ellipsis";

export interface ChatBubbleLeftEllipsisIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ChatBubbleLeftEllipsisIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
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
const KEYFRAMES = [1,0,0,1,1,0,0,1];
const DURATION = 1.5;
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

const ChatBubbleLeftEllipsisIcon = ({
  className,
  size = 28,
  mode = "css",
  animate = false,
  trigger = "hover",
  state = "idle",
  ...props
}: ChatBubbleLeftEllipsisIconProps) => {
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
      className={cn("heroicon", mode === "css" && "heroicon-chat-bubble-left-ellipsis", className)}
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
        <path d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
        <path d="M12.75 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
        <path d="M16.875 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0" />
        <path d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
          </>
        ) : (
          <g dangerouslySetInnerHTML={{ __html: states[state] }} />
        )}
      </svg>
    </div>
  );
};

ChatBubbleLeftEllipsisIcon.displayName = "ChatBubbleLeftEllipsisIcon";

export { ChatBubbleLeftEllipsisIcon };
