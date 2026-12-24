import React, { useEffect, useRef } from "react";
import { Pressable } from "react-native";

import type { IconProps } from "./types";

interface IconWrapperProps extends Pick<
  IconProps,
  "controlled" | "onPress" | "trigger"
> {
  onPressIn?: () => void;
  onPressOut?: () => void;
  children: React.ReactNode;
}

// How long a mount plays an icon before it goes back to rest.
const PLAY_MS = 1200;

/**
 * Wraps icon content in a Pressable when not in controlled mode.
 * In controlled mode, renders children directly without interaction handling.
 */
export const IconWrapper = ({
  controlled,
  onPress,
  onPressIn,
  onPressOut,
  trigger = "press",
  children,
}: IconWrapperProps) => {
  const latest = useRef({ onPressIn, onPressOut });
  useEffect(() => {
    latest.current = { onPressIn, onPressOut };
  });

  useEffect(() => {
    if (trigger !== "mount") {
      return;
    }
    latest.current.onPressIn?.();
    const timer = setTimeout(() => latest.current.onPressOut?.(), PLAY_MS);
    return () => clearTimeout(timer);
  }, [trigger]);

  if (controlled) {
    // oxlint-disable-next-line react/jsx-no-useless-fragment -- keeps this exported component's return type JSX.Element; returning bare ReactNode breaks consumers on @types/react <18.2.8 (peer react >=18)
    return <>{children}</>;
  }

  return (
    <Pressable
      onPress={onPress}
      onPressIn={trigger === "press" ? onPressIn : undefined}
      onPressOut={trigger === "press" ? onPressOut : undefined}
    >
      {children}
    </Pressable>
  );
};
