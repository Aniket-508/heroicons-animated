package io.github.heroiconsanimated

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.Modifier
import androidx.compose.ui.MotionDurationScale
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.ClipOp
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.DrawTransform
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.unit.Dp
import kotlin.math.floor

/** What the thing an icon stands for is doing. */
enum class HeroiconState { Idle, Waiting, Working, Failed, Done }

/** What plays an icon by itself. */
enum class HeroiconTrigger { Tap, Mount, None }

internal enum class HeroiconStateEase {
  Linear,
  EaseInOut,
  EaseOut;

  operator fun invoke(t: Float): Float = when (this) {
    Linear -> t
    EaseInOut -> if (t < 0.5f) 2 * t * t else 1 - 2 * (1 - t) * (1 - t)
    EaseOut -> 1 - (1 - t) * (1 - t)
  }
}

/**
 * Keyframes for any of the channels, all on the same [times] (evenly spaced
 * when null). The last keyframe is the rest pose, shown when animations are off.
 */
internal class HeroiconStateMotion(
  val duration: Float,
  val rotate: List<Float>? = null,
  val x: List<Float>? = null,
  val y: List<Float>? = null,
  val scaleX: List<Float>? = null,
  val scaleY: List<Float>? = null,
  val opacity: List<Float>? = null,
  /** How much of the stroke is drawn, 0 to 1. */
  val draw: List<Float>? = null,
  val times: List<Float>? = null,
  val delay: Float = 0f,
  val loop: Boolean = false,
  val ease: HeroiconStateEase = HeroiconStateEase.EaseInOut,
) {
  /** A channel's value after [elapsed] seconds; its rest pose when that is [AT_REST]. */
  fun sample(values: List<Float>?, rest: Float, elapsed: Float): Float {
    if (values == null) return rest
    if (elapsed == AT_REST) return values.last()
    var progress = (elapsed - delay) / duration
    if (progress <= 0f) return values.first()
    if (loop) {
      progress -= floor(progress)
    } else if (progress >= 1f) {
      return values.last()
    }
    val last = values.size - 1
    fun time(index: Int) = times?.get(index) ?: (index.toFloat() / last)
    var index = 0
    while (index < last - 1 && progress >= time(index + 1)) index++
    val t = (progress - time(index)) / (time(index + 1) - time(index))
    return values[index] + (values[index + 1] - values[index]) * ease(t.coerceIn(0f, 1f))
  }
}

internal class HeroiconStatePart(
  d: String,
  val dashed: Boolean = false,
  /** Whether the drawing's notch is cut out of it. */
  val notched: Boolean = false,
  /** The pivot of its rotation and scale. */
  val origin: Offset = CENTER,
  val motion: HeroiconStateMotion? = null,
  /** The length of its longest subpath, for a part that draws in. */
  val length: Float = 0f,
) {
  val path: Path by lazy { PathParser().parsePathString(d).toPath() }
}

internal class HeroiconStateNotch(val center: Offset, val radius: Float)

internal class HeroiconStateDrawing(
  val parts: List<HeroiconStatePart>,
  /** The whole icon's motion, around its centre. */
  val motion: HeroiconStateMotion? = null,
  /** A circle kept clear around the mark. */
  val notch: HeroiconStateNotch? = null,
) {
  private val motions = (parts.map { it.motion } + motion).filterNotNull()
  val loops = motions.any { it.loop }

  /** Seconds until everything that plays once has played. */
  val length = motions.maxOfOrNull { it.delay + it.duration } ?: 0f
}

private val CENTER = Offset(12f, 12f)
private const val AT_REST = -1f
private const val NANOS_PER_SECOND = 1_000_000_000f

/** Draws an icon in a state, and plays its motion. */
@Composable
internal fun HeroiconStateCanvas(
  drawing: HeroiconStateDrawing,
  modifier: Modifier,
  color: Color,
  size: Dp,
  strokeWidth: Dp,
) {
  var elapsed by remember(drawing) { mutableFloatStateOf(0f) }

  LaunchedEffect(drawing) {
    if (coroutineContext[MotionDurationScale]?.scaleFactor == 0f) {
      elapsed = AT_REST
      return@LaunchedEffect
    }
    val start = withFrameNanos { it }
    while (drawing.loops || elapsed < drawing.length) {
      withFrameNanos { elapsed = (it - start) / NANOS_PER_SECOND }
    }
    elapsed = AT_REST
  }

  Canvas(modifier.size(size)) {
    val unit = this.size.minDimension / 24f
    val width = strokeWidth.toPx() / unit
    withTransform({
      scale(unit, unit, pivot = Offset.Zero)
      move(drawing.motion, CENTER, elapsed)
    }) {
      val opacity = drawing.motion.opacityAt(elapsed)
      for (part in drawing.parts) {
        drawPart(part, drawing.notch, color, width, opacity, elapsed)
      }
    }
  }
}

private fun HeroiconStateMotion?.opacityAt(elapsed: Float): Float =
  this?.sample(opacity, 1f, elapsed) ?: 1f

private fun DrawTransform.move(motion: HeroiconStateMotion?, origin: Offset, elapsed: Float) {
  if (motion == null) return
  translate(motion.sample(motion.x, 0f, elapsed), motion.sample(motion.y, 0f, elapsed))
  rotate(motion.sample(motion.rotate, 0f, elapsed), origin)
  scale(motion.sample(motion.scaleX, 1f, elapsed), motion.sample(motion.scaleY, 1f, elapsed), origin)
}

private fun DrawScope.drawPart(
  part: HeroiconStatePart,
  notch: HeroiconStateNotch?,
  color: Color,
  strokeWidth: Float,
  opacity: Float,
  elapsed: Float,
) {
  val motion = part.motion
  val drawn = motion?.sample(motion.draw, 1f, elapsed) ?: 1f
  if (drawn <= 0f) return
  val dashes = when {
    part.dashed -> PathEffect.dashPathEffect(floatArrayOf(1.5f, 3f))
    drawn < 1f -> PathEffect.dashPathEffect(
      floatArrayOf(part.length, part.length),
      part.length * (1 - drawn),
    )
    else -> null
  }
  withTransform({
    move(motion, part.origin, elapsed)
    if (part.notched && notch != null) {
      clipPath(Path().apply { addOval(Rect(notch.center, notch.radius)) }, ClipOp.Difference)
    }
  }) {
    drawPath(
      part.path,
      color,
      alpha = opacity * motion.opacityAt(elapsed),
      style = Stroke(strokeWidth, cap = StrokeCap.Round, join = StrokeJoin.Round, pathEffect = dashes),
    )
  }
}
