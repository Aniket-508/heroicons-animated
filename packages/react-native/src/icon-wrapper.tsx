import React from "react";
import { Pressable } from "react-native";

import type { IconProps } from "./types";

interface IconWrapperProps extends Pick<IconProps, "controlled" | "onPress"> {
  onPressIn?: () => void;
  onPressOut?: () => void;
  children: React.ReactNode;
}

/**
 * Wraps icon content in a Pressable when not in controlled mode.
 * In controlled mode, renders children directly without interaction handling.
 */
export const IconWrapper = ({
  controlled,
  onPress,
  onPressIn,
  onPressOut,
  children,
}: IconWrapperProps) => {
  if (controlled) {
    // oxlint-disable-next-line react/jsx-no-useless-fragment -- keeps this exported component's return type JSX.Element; returning bare ReactNode breaks consumers on @types/react <18.2.8 (peer react >=18)
    return <>{children}</>;
  }

  return (
    <Pressable onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
      {children}
    </Pressable>
  );
};
