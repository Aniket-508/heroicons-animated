import type { JSX } from "preact";
import { useRef } from "preact/hooks";
import { cn } from "@/lib/utils";

export interface ChatBubbleOvalLeftEllipsisIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ChatBubbleOvalLeftEllipsisIconProps extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
  mode?: "css" | "motion";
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

const ChatBubbleOvalLeftEllipsisIcon = ({
  className,
  size = 28,
  mode = "css",
  onMouseEnter,
  onMouseLeave,
  ...props
}: ChatBubbleOvalLeftEllipsisIconProps) => {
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
      className={cn("heroicon", `heroicon-chat-bubble-oval-left-ellipsis`, className)}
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
        <path  />
        <path d="M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
      </svg>
    </div>
  );
};

ChatBubbleOvalLeftEllipsisIcon.displayName = "ChatBubbleOvalLeftEllipsisIcon";

export { ChatBubbleOvalLeftEllipsisIcon };
