import { useEffect, useId } from "react";
import type { ReactNode } from "react";
import { StyleSheet } from "react-native";
import type { ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Defs, Mask, Path, Rect } from "react-native-svg";

import { AnimatedPath } from "./animated-components";
import type {
  IconStateDrawing as Drawing,
  IconStateMotion,
  IconStatePart,
} from "./icon-state";

/** A channel's value at `progress` (0 to 1), eased between its keyframes. */
const sample = (
  values: number[] | undefined,
  rest: number,
  motion: IconStateMotion,
  progress: number
): number => {
  "worklet";
  if (!values) {
    return rest;
  }
  const last = values.length - 1;
  const at = (index: number) => motion.times?.[index] ?? index / last;
  let index = 0;
  while (index < last - 1 && progress >= at(index + 1)) {
    index += 1;
  }
  const span = at(index + 1) - at(index);
  const t = Math.min(1, Math.max(0, (progress - at(index)) / span));
  let eased = t;
  if (motion.ease === "easeOut") {
    eased = 1 - (1 - t) * (1 - t);
  } else if (motion.ease !== "linear") {
    eased = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
  }
  return values[index] + (values[index + 1] - values[index]) * eased;
};

/** Runs from 0 to 1 over a motion, again and again for a loop. */
const useProgress = (motion: IconStateMotion | undefined) => {
  const isReduced = useReducedMotion();
  const progress = useSharedValue(motion && !isReduced ? 0 : 1);

  useEffect(() => {
    if (!motion || isReduced) {
      progress.value = 1;
      return;
    }
    progress.value = 0;
    const once = withTiming(1, {
      duration: motion.duration * 1000,
      easing: Easing.linear,
    });
    progress.value = withDelay(
      (motion.delay ?? 0) * 1000,
      motion.loop ? withRepeat(once, -1) : once
    );
    return () => cancelAnimation(progress);
  }, [isReduced, motion, progress]);

  return progress;
};

const STILL: IconStateMotion = { duration: 1 };

const CENTRE = [12, 12];

/** A layer the size of the icon that moves around `origin`. */
const Moving = ({
  children,
  motion = STILL,
  origin = CENTRE,
  size,
  style,
}: {
  children: ReactNode;
  motion?: IconStateMotion;
  origin?: number[];
  size: number;
  style?: ViewStyle;
}) => {
  const progress = useProgress(motion === STILL ? undefined : motion);
  const unit = size / 24;
  // Views turn and scale around their centre: go there from the origin and back.
  const [dx, dy] = [(origin[0] - 12) * unit, (origin[1] - 12) * unit];

  const moving = useAnimatedStyle(() => {
    const at = progress.value;
    return {
      opacity: sample(motion.opacity, 1, motion, at),
      transform: [
        { translateX: sample(motion.x, 0, motion, at) * unit + dx },
        { translateY: sample(motion.y, 0, motion, at) * unit + dy },
        { rotate: `${sample(motion.rotate, 0, motion, at)}deg` },
        { scaleX: sample(motion.scaleX, 1, motion, at) },
        { scaleY: sample(motion.scaleY, 1, motion, at) },
        { translateX: -dx },
        { translateY: -dy },
      ],
    };
  });

  return <Animated.View style={[style, moving]}>{children}</Animated.View>;
};

/** A path that draws itself in, as a dash as long as it is. */
const DrawnPath = ({
  color,
  length = 0,
  motion,
  strokeWidth,
  d,
}: {
  color: string;
  d: string;
  length?: number;
  motion: IconStateMotion;
  strokeWidth: number;
}) => {
  const progress = useProgress(motion);
  const drawn = useAnimatedProps(() => {
    const amount = sample(motion.draw, 1, motion, progress.value);
    return {
      // Undrawn, a round cap would still leave a dot.
      opacity: amount > 0 ? 1 : 0,
      strokeDashoffset: length * (1 - amount),
    };
  });

  return (
    <AnimatedPath
      animatedProps={drawn}
      d={d}
      stroke={color}
      strokeDasharray={[length, length]}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    />
  );
};

/** Spelled out: `StyleSheet.absoluteFillObject` is gone from newer React Native. */
const OVERLAID: ViewStyle = {
  bottom: 0,
  left: 0,
  position: "absolute",
  right: 0,
  top: 0,
};

interface IconStateDrawingProps {
  color: string;
  drawing: Drawing;
  size: number;
  strokeWidth: number;
  style?: ViewStyle;
}

/** An icon in a state, with its motion. */
export const IconStateDrawing = ({
  color,
  drawing: { motion, notch, parts },
  size,
  strokeWidth,
  style,
}: IconStateDrawingProps) => {
  const maskId = useId().split(":").join("");

  const renderPart = (part: IconStatePart, index: number) => {
    // A drawing motion plays on the stroke; the rest move the whole layer.
    const { draw } = part.motion ?? {};
    return (
      <Moving
        // oxlint-disable-next-line react/no-array-index-key -- a drawing's parts never change
        key={index}
        motion={draw ? undefined : part.motion}
        origin={part.origin}
        size={size}
        style={OVERLAID}
      >
        <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
          {part.notched && notch && (
            <Defs>
              <Mask id={maskId}>
                <Rect fill="white" height={24} width={24} x={0} y={0} />
                <Circle cx={notch.cx} cy={notch.cy} fill="black" r={notch.r} />
              </Mask>
            </Defs>
          )}
          {part.motion && draw ? (
            <DrawnPath
              color={color}
              d={part.d}
              length={part.length}
              motion={part.motion}
              strokeWidth={strokeWidth}
            />
          ) : (
            <Path
              d={part.d}
              mask={part.notched ? `url(#${maskId})` : undefined}
              stroke={color}
              strokeDasharray={part.dashed ? [1.5, 3] : undefined}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={strokeWidth}
            />
          )}
        </Svg>
      </Moving>
    );
  };

  return (
    <Moving
      motion={motion}
      size={size}
      style={StyleSheet.flatten([{ height: size, width: size }, style])}
    >
      {parts.map(renderPart)}
    </Moving>
  );
};
