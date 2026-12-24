import 'package:flutter/widgets.dart';

/// What the thing an icon stands for is doing.
enum HeroiconState {
  /// The plain icon, which plays on its trigger.
  idle,

  /// A dashed outline that fades in and out.
  waiting,

  /// A motion of the icon's own, until the state changes.
  working,

  /// A shake, then a cross.
  failed,

  /// A check, drawn in.
  done,
}

/// Keyframes for any of the channels, all on the same [times].
///
/// The last keyframe is the rest pose, which reduced motion shows.
class HeroiconStateMotion {
  const HeroiconStateMotion({
    required this.duration,
    this.rotate,
    this.x,
    this.y,
    this.scaleX,
    this.scaleY,
    this.opacity,
    this.draw,
    this.times,
    this.delay = 0,
    this.loop = false,
    this.curve = Curves.easeInOut,
  });

  /// Rotation in degrees.
  final List<double>? rotate;

  /// Horizontal movement in units of the 24 grid.
  final List<double>? x;

  /// Vertical movement in units of the 24 grid.
  final List<double>? y;

  /// Horizontal scale.
  final List<double>? scaleX;

  /// Vertical scale.
  final List<double>? scaleY;

  /// Opacity from 0 to 1.
  final List<double>? opacity;

  /// How much of the stroke is drawn, from 0 to 1.
  final List<double>? draw;

  /// When each keyframe is reached, from 0 to 1. Evenly spaced when null.
  final List<double>? times;

  /// Length in seconds.
  final double duration;

  /// Seconds before it starts.
  final double delay;

  /// Whether it plays again and again.
  final bool loop;

  /// The easing between two keyframes.
  final Curve curve;

  /// The value of [values] after [elapsed] seconds; the rest pose when null.
  double sample(List<double>? values, double rest, double? elapsed) {
    if (values == null) return rest;
    if (elapsed == null) return values.last;
    var progress = (elapsed - delay) / duration;
    if (progress <= 0) return values.first;
    if (loop) {
      progress -= progress.floorToDouble();
    } else if (progress >= 1) {
      return values.last;
    }
    final last = values.length - 1;
    double at(int index) => times?[index] ?? index / last;
    var index = 0;
    while (index < last - 1 && progress >= at(index + 1)) {
      index++;
    }
    final t = ((progress - at(index)) / (at(index + 1) - at(index))).clamp(
      0.0,
      1.0,
    );
    return values[index] +
        (values[index + 1] - values[index]) * curve.transform(t);
  }
}

/// One stroke of an icon in a state.
class HeroiconStatePart {
  const HeroiconStatePart({
    required this.d,
    this.dashed = false,
    this.notched = false,
    this.origin = const Offset(12, 12),
    this.motion,
  });

  /// SVG path data on the 24 grid.
  final String d;

  /// Whether the stroke is dashed.
  final bool dashed;

  /// Whether the drawing's notch is cut out of it.
  final bool notched;

  /// The pivot of its rotation and scale.
  final Offset origin;

  /// Its own motion, on top of the drawing's.
  final HeroiconStateMotion? motion;
}

/// An icon in a state.
class HeroiconStateDrawing {
  const HeroiconStateDrawing({
    required this.parts,
    this.motion,
    this.notchCenter,
    this.notchRadius = 0,
  });

  /// The strokes, back to front.
  final List<HeroiconStatePart> parts;

  /// The whole icon's motion, around its centre.
  final HeroiconStateMotion? motion;

  /// The centre of the circle kept clear around the mark, if any.
  final Offset? notchCenter;

  /// The radius of the circle kept clear around the mark.
  final double notchRadius;

  /// Whether anything in it plays again and again.
  bool get loops =>
      (motion?.loop ?? false) ||
      parts.any((part) => part.motion?.loop ?? false);

  /// Seconds until everything that plays once has played.
  double get length => [
    motion,
    for (final part in parts) part.motion,
  ].fold(0, (longest, motion) {
    if (motion == null) return longest;
    final end = motion.delay + motion.duration;
    return end > longest ? end : longest;
  });
}
