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
import { states } from "../states/cloud-arrow-down";
import type { IconHandle, IconProps } from "../types";

export type CloudArrowDownIconHandle = IconHandle;

const CloudArrowDownIcon = forwardRef<CloudArrowDownIconHandle, IconProps & { state?: IconState }>(
  ({ size = 28, color = "currentColor", strokeWidth = 1.5, style, controlled, onPress, trigger, state = "idle" }, ref) => {
    const translateY = useSharedValue(0);

    const startAnimation = useCallback(() => {
      translateY.value = withSequence(
        withTiming(0, { duration: 167 }),
        withTiming(2, { duration: 167 }),
        withTiming(0, { duration: 167 })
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
              d="M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z"
              stroke={color}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={strokeWidth}
            />
            <Path
              d="M12 9.75v6.75m0 0-3-3m3 3 3-3"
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

CloudArrowDownIcon.displayName = "CloudArrowDownIcon";

export { CloudArrowDownIcon };
