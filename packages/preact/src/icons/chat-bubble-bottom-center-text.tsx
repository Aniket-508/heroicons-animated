import type { JSX } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { attachTrigger } from "@/icon-trigger";
import type { IconTrigger } from "@/icon-trigger";
import { cn } from "@/lib/utils";

export interface ChatBubbleBottomCenterTextIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ChatBubbleBottomCenterTextIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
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

const ChatBubbleBottomCenterTextIcon = ({
  className,
  size = 28,
  mode = "css",
  animate = false,
  trigger = "hover",
  ...props
}: ChatBubbleBottomCenterTextIconProps) => {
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
      className={cn("heroicon", mode === "css" && "heroicon-chat-bubble-bottom-center-text", className)}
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
        <path d="M7.5 8.25h9" />
        <path d="M7.5 11.25H12" />
        <path d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
      </svg>
    </div>
  );
};

ChatBubbleBottomCenterTextIcon.displayName = "ChatBubbleBottomCenterTextIcon";

export { ChatBubbleBottomCenterTextIcon };
