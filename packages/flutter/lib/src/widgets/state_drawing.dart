import 'dart:math' as math;

import 'package:flutter/scheduler.dart';
import 'package:flutter/widgets.dart';
import 'package:heroicons_animated/src/models/icon_state.dart';
import 'package:heroicons_animated/src/painters/path_cache.dart';

/// Draws an icon in a state, and plays its motion.
class HeroiconStateView extends StatefulWidget {
  const HeroiconStateView({
    required this.drawing,
    required this.size,
    required this.color,
    required this.strokeWidth,
    super.key,
  });

  /// What to draw.
  final HeroiconStateDrawing drawing;

  /// The size in logical pixels.
  final double size;

  /// The stroke color.
  final Color color;

  /// The stroke width on the 24 grid.
  final double strokeWidth;

  @override
  State<HeroiconStateView> createState() => _HeroiconStateViewState();
}

class _HeroiconStateViewState extends State<HeroiconStateView>
    with SingleTickerProviderStateMixin {
  late final Ticker _ticker = createTicker(_onTick);

  /// Seconds since the state began; null shows the rest pose.
  final ValueNotifier<double?> _elapsed = ValueNotifier(0);

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _play();
  }

  @override
  void didUpdateWidget(covariant HeroiconStateView oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.drawing != widget.drawing) _play();
  }

  @override
  void dispose() {
    _ticker.dispose();
    _elapsed.dispose();
    super.dispose();
  }

  void _play() {
    _ticker.stop();
    if (MediaQuery.maybeDisableAnimationsOf(context) ?? false) {
      _elapsed.value = null;
      return;
    }
    _elapsed.value = 0;
    _ticker.start();
  }

  void _onTick(Duration elapsed) {
    final seconds = elapsed.inMicroseconds / Duration.microsecondsPerSecond;
    _elapsed.value = seconds;
    if (!widget.drawing.loops && seconds >= widget.drawing.length) {
      _ticker.stop();
    }
  }

  @override
  Widget build(BuildContext context) {
    return RepaintBoundary(
      child: CustomPaint(
        size: Size.square(widget.size),
        painter: _StatePainter(
          drawing: widget.drawing,
          elapsed: _elapsed,
          color: widget.color,
          strokeWidth: widget.strokeWidth,
        ),
      ),
    );
  }
}

class _StatePainter extends CustomPainter {
  _StatePainter({
    required this.drawing,
    required this.elapsed,
    required this.color,
    required this.strokeWidth,
  }) : super(repaint: elapsed);

  final HeroiconStateDrawing drawing;
  final ValueNotifier<double?> elapsed;
  final Color color;
  final double strokeWidth;

  static const _center = Offset(12, 12);

  @override
  void paint(Canvas canvas, Size size) {
    canvas
      ..save()
      ..scale(size.width / 24);
    final opacity = _move(canvas, drawing.motion, _center);
    for (final part in drawing.parts) {
      _paintPart(canvas, part, opacity);
    }
    canvas.restore();
  }

  /// Applies [motion] to the canvas and returns its opacity.
  double _move(Canvas canvas, HeroiconStateMotion? motion, Offset origin) {
    if (motion == null) return 1;
    final at = elapsed.value;
    canvas
      ..translate(
        motion.sample(motion.x, 0, at) + origin.dx,
        motion.sample(motion.y, 0, at) + origin.dy,
      )
      ..rotate(motion.sample(motion.rotate, 0, at) * math.pi / 180)
      ..scale(
        motion.sample(motion.scaleX, 1, at),
        motion.sample(motion.scaleY, 1, at),
      )
      ..translate(-origin.dx, -origin.dy);
    return motion.sample(motion.opacity, 1, at);
  }

  void _paintPart(Canvas canvas, HeroiconStatePart part, double opacity) {
    final motion = part.motion;
    canvas.save();
    final alpha = opacity * _move(canvas, motion, part.origin);
    final notch = drawing.notchCenter;
    if (part.notched && notch != null) {
      canvas.clipPath(
        Path()
          ..fillType = PathFillType.evenOdd
          ..addRect(const Rect.fromLTWH(-12, -12, 48, 48))
          ..addOval(
            Rect.fromCircle(center: notch, radius: drawing.notchRadius),
          ),
      );
    }
    final paint =
        Paint()
          ..color = color.withValues(alpha: color.a * alpha)
          ..style = PaintingStyle.stroke
          ..strokeWidth = strokeWidth
          ..strokeCap = StrokeCap.round
          ..strokeJoin = StrokeJoin.round;
    final drawn = motion?.sample(motion.draw, 1, elapsed.value) ?? 1;
    if (drawn >= 1 && !part.dashed) {
      canvas.drawPath(PathCache.parsePath(part.d), paint);
    } else if (drawn > 0) {
      for (final metric in PathCache.getMetrics(part.d, 1)) {
        if (part.dashed) {
          for (var at = 0.0; at < metric.length; at += 4.5) {
            canvas.drawPath(metric.extractPath(at, at + 1.5), paint);
          }
        } else {
          canvas.drawPath(metric.extractPath(0, metric.length * drawn), paint);
        }
      }
    }
    canvas.restore();
  }

  @override
  bool shouldRepaint(covariant _StatePainter oldDelegate) =>
      oldDelegate.drawing != drawing ||
      oldDelegate.color != color ||
      oldDelegate.strokeWidth != strokeWidth;
}
