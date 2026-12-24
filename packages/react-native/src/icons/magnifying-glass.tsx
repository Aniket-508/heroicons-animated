import { forwardRef, useCallback, useImperativeHandle } from "react";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import type { IconState } from "../icon-state";
import { IconStateDrawing } from "../icon-state-drawing";
import { IconWrapper } from "../icon-wrapper";
import { states } from "../states/magnifying-glass";
import type { IconHandle, IconProps } from "../types";

export type MagnifyingGlassIconHandle = IconHandle;

const MagnifyingGlassIcon = forwardRef<MagnifyingGlassIconHandle, IconProps & { state?: IconState }>(
  ({ size = 28, color = "currentColor", strokeWidth = 1.5, style, controlled, onPress, trigger, state = "idle" }, ref) => {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    const startAnimation = useCallback(() => {
      translateX.value = withSequence(
        withTiming(0, { duration: 250 }),
        withTiming(0, { duration: 250 }),
        withTiming(-3, { duration: 250 }),
        withTiming(0, { duration: 250 })
      );
      translateY.value = withSequence(
        withTiming(0, { duration: 250 }),
        withTiming(-4, { duration: 250 }),
        withTiming(0, { duration: 250 }),
        withTiming(0, { duration: 250 })
      );
    }, [translateX, translateY]);

    const stopAnimation = useCallback(() => {
      translateX.value = withTiming(0, { duration: 200 });
      translateY.value = withTiming(0, { duration: 200 });
    }, [translateX, translateY]);

    useImperativeHandle(ref, () => ({
      startAnimation,
      stopAnimation,
    }));

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: translateX.value }, { translateY: translateY.value }],
    }));

    if (state !== "idle") {
      return (
        <IconWrapper onPress={onPress} trigger="none">
          <IconStateDrawing
            color={color}
            drawing={states[state]}
            key={state}
            size={size}
            strokeWidth={strokeWidth}
            style={style}
          />
        </IconWrapper>
      );
    }

    return (
      <IconWrapper
        controlled={controlled}
        trigger={trigger}
        onPress={onPress}
        onPressIn={startAnimation}
        onPressOut={stopAnimation}
      >
        <Animated.View style={[animatedStyle, style]}>
          <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
            <Path
              d="M21 21L15.8033 15.8033M15.8033 15.8033C17.1605 14.4461 18 12.5711 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18C12.5711 18 14.4461 17.1605 15.8033 15.8033Z"
              stroke={color}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={strokeWidth}
            />
          </Svg>
        </Animated.View>
      </IconWrapper>
    );
  }
);

MagnifyingGlassIcon.displayName = "MagnifyingGlassIcon";

export { MagnifyingGlassIcon };
