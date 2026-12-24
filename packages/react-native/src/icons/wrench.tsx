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
import { states } from "../states/wrench";
import type { IconHandle, IconProps } from "../types";

export type WrenchIconHandle = IconHandle;

const WrenchIcon = forwardRef<WrenchIconHandle, IconProps & { state?: IconState }>(
  ({ size = 28, color = "currentColor", strokeWidth = 1.5, style, controlled, onPress, trigger, state = "idle" }, ref) => {
    const rotate = useSharedValue(0);

    const startAnimation = useCallback(() => {
      rotate.value = withSequence(
        withTiming(0, { duration: 50 }),
        withTiming(12, { duration: 50 }),
        withTiming(-14, { duration: 50 }),
        withTiming(4, { duration: 50 }),
        withTiming(0, { duration: 50 })
      );
    }, [rotate]);

    const stopAnimation = useCallback(() => {
      rotate.value = withTiming(0, { duration: 200 });
    }, [rotate]);

    useImperativeHandle(ref, () => ({
      startAnimation,
      stopAnimation,
    }));

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ rotate: `${rotate.value}deg` }],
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
              d="M21.75 6.75a4.5 4.5 0 0 1-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 1 1-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 0 1 6.336-4.486l-3.276 3.276a3.004 3.004 0 0 0 2.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852Z"
              stroke={color}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={strokeWidth}
            />
            <Path
              d="M4.867 19.125h.008v.008h-.008v-.008Z"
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

WrenchIcon.displayName = "WrenchIcon";

export { WrenchIcon };
