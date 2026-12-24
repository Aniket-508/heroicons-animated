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
import { states } from "../states/microphone";
import type { IconHandle, IconProps } from "../types";

export type MicrophoneIconHandle = IconHandle;

const MicrophoneIcon = forwardRef<MicrophoneIconHandle, IconProps & { state?: IconState }>(
  ({ size = 28, color = "currentColor", strokeWidth = 1.5, style, controlled, onPress, trigger, state = "idle" }, ref) => {
    const translateY = useSharedValue(0);

    const startAnimation = useCallback(() => {
      translateY.value = withSequence(
        withTiming(0, { duration: 120 }),
        withTiming(-3, { duration: 120 }),
        withTiming(0, { duration: 120 }),
        withTiming(-2, { duration: 120 }),
        withTiming(0, { duration: 120 })
      );
    }, [translateY]);

    const stopAnimation = useCallback(() => {
      translateY.value = withTiming(0, { duration: 200 });
    }, [translateY]);

    useImperativeHandle(ref, () => ({
      startAnimation,
      stopAnimation,
    }));

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateY: translateY.value }],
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
              d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5"
              stroke={color}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={strokeWidth}
            />
            <Path
              d="M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"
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

MicrophoneIcon.displayName = "MicrophoneIcon";

export { MicrophoneIcon };
