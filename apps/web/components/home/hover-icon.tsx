import type { IconState } from "@heroicons-animated/catalog";
import { useEffect, useRef } from "react";

import { AnimatedIcon } from "@/components/animated-icon";
import { cn } from "@/lib/utils";
import type { AnimatedIconHandle } from "@/types/icon";

interface HoverIconProps {
  name: string;
  /** Plays the motion while true, besides on hover. */
  playing?: boolean;
  className?: string;
  /** For an icon with states. */
  state?: IconState;
}

/** An animated icon that plays while hovered or while `playing` is set. */
const HoverIcon = ({
  name,
  playing = false,
  className,
  state,
}: HoverIconProps) => {
  const ref = useRef<AnimatedIconHandle>(null);
  const wasPlaying = useRef(false);

  // Stop only after playing: icons mount at rest already.
  useEffect(() => {
    if (playing) {
      ref.current?.startAnimation();
    } else if (wasPlaying.current) {
      ref.current?.stopAnimation();
    }
    wasPlaying.current = playing;
  }, [playing]);

  return (
    <AnimatedIcon
      className={cn(
        "flex items-center justify-center [&_svg]:size-full",
        className
      )}
      name={name}
      onMouseEnter={() => ref.current?.startAnimation()}
      onMouseLeave={() => {
        if (!playing) {
          ref.current?.stopAnimation();
        }
      }}
      ref={ref}
      state={state}
    />
  );
};

export { HoverIcon };
