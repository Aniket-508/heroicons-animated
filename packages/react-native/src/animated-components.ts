import type { ComponentClass } from "react";
import Animated from "react-native-reanimated";
import type { AnimatedProps } from "react-native-reanimated";
import {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Polyline,
  Rect,
  Svg,
} from "react-native-svg";
import type {
  CircleProps,
  EllipseProps,
  GProps,
  LineProps,
  PathProps,
  PolygonProps,
  PolylineProps,
  RectProps,
  SvgProps,
} from "react-native-svg";

/** An animated react-native-svg element, typed so declarations stay portable. */
type AnimatedSvgElement<P extends object> = ComponentClass<AnimatedProps<P>>;

/**
 * Pre-created animated SVG components for use in icon implementations.
 * Using Animated.createAnimatedComponent() wraps react-native-svg
 * components so their props can be driven by shared values.
 */
export const AnimatedSvg: AnimatedSvgElement<SvgProps> =
  Animated.createAnimatedComponent(Svg);
export const AnimatedPath: AnimatedSvgElement<PathProps> =
  Animated.createAnimatedComponent(Path);
export const AnimatedCircle: AnimatedSvgElement<CircleProps> =
  Animated.createAnimatedComponent(Circle);
export const AnimatedRect: AnimatedSvgElement<RectProps> =
  Animated.createAnimatedComponent(Rect);
export const AnimatedG: AnimatedSvgElement<GProps> =
  Animated.createAnimatedComponent(G);
export const AnimatedLine: AnimatedSvgElement<LineProps> =
  Animated.createAnimatedComponent(Line);
export const AnimatedEllipse: AnimatedSvgElement<EllipseProps> =
  Animated.createAnimatedComponent(Ellipse);
export const AnimatedPolygon: AnimatedSvgElement<PolygonProps> =
  Animated.createAnimatedComponent(Polygon);
export const AnimatedPolyline: AnimatedSvgElement<PolylineProps> =
  Animated.createAnimatedComponent(Polyline);
