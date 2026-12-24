package io.github.heroiconsanimated

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.KeyframesSpec
import androidx.compose.animation.core.keyframes
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/** A single SVG element that makes up an icon. */
sealed interface HeroiconElement {
  data class Path(val d: String) : HeroiconElement
  /** A path painted in, without a stroke. */
  data class Filled(val d: String) : HeroiconElement
  data class Circle(val cx: Float, val cy: Float, val r: Float) : HeroiconElement
  data class Line(val x1: Float, val y1: Float, val x2: Float, val y2: Float) : HeroiconElement
  data class Rect(val x: Float, val y: Float, val width: Float, val height: Float) : HeroiconElement
}

enum class HeroiconAnimationProperty { Rotate, Scale, TranslateX, TranslateY, Opacity }

data class HeroiconAnimation(
  val property: HeroiconAnimationProperty,
  val keyframes: List<Float>,
  val duration: Float,
)

data class HeroiconData(
  val name: String,
  val elements: List<HeroiconElement>,
  val animation: HeroiconAnimation? = null,
)

/**
 * The animated Heroicon. Plays on its [trigger], and shows its [state]: while
 * that isn't idle, nothing else plays it. Only the icons in [HeroiconStates]
 * have more than idle.
 */
@Composable
fun Heroicon(
  data: HeroiconData,
  modifier: Modifier = Modifier,
  color: Color = Color.Black,
  size: Dp = 28.dp,
  strokeWidth: Dp = 1.5.dp,
  trigger: HeroiconTrigger = HeroiconTrigger.Tap,
  state: HeroiconState = HeroiconState.Idle,
) {
  val drawing = HeroiconStates.all[data.name]?.get(state)
  if (drawing != null) {
    HeroiconStateCanvas(drawing, modifier, color, size, strokeWidth)
    return
  }

  val rotation = remember { Animatable(0f) }
  val scale = remember { Animatable(1f) }
  val offsetX = remember { Animatable(0f) }
  val offsetY = remember { Animatable(0f) }
  val opacity = remember { Animatable(1f) }

  var plays by remember { mutableIntStateOf(if (trigger == HeroiconTrigger.Mount) 1 else 0) }

  LaunchedEffect(plays) {
    val animation = data.animation ?: return@LaunchedEffect
    if (plays == 0) return@LaunchedEffect
    val spec = animation.keyframesSpec()
    when (animation.property) {
      HeroiconAnimationProperty.Rotate -> rotation.animateTo(0f, spec)
      HeroiconAnimationProperty.Scale -> scale.animateTo(1f, spec)
      HeroiconAnimationProperty.TranslateX -> offsetX.animateTo(0f, spec)
      HeroiconAnimationProperty.TranslateY -> offsetY.animateTo(0f, spec)
      HeroiconAnimationProperty.Opacity -> opacity.animateTo(1f, spec)
    }
  }

  Canvas(
    modifier = modifier
      .clickable(
        interactionSource = remember { MutableInteractionSource() },
        indication = null,
        enabled = trigger == HeroiconTrigger.Tap,
      ) { plays++ }
      .graphicsLayer {
        rotationZ = rotation.value
        scaleX = scale.value
        scaleY = scale.value
        translationX = offsetX.value * size.toPx() / 24f
        translationY = offsetY.value * size.toPx() / 24f
        this.alpha = opacity.value
      }
      .size(size),
  ) {
    val scaleFactor = size.toPx() / 24f
    val strokeWidthPx = strokeWidth.toPx() / scaleFactor
    withTransform({ scale(scaleFactor, scaleFactor, pivot = Offset.Zero) }) {
      for (element in data.elements) {
        when (element) {
          is HeroiconElement.Path -> {
            val path = PathParser().parsePathString(element.d).toPath()
            drawPath(path, color, style = Stroke(strokeWidthPx, cap = StrokeCap.Round, join = StrokeJoin.Round))
          }
          is HeroiconElement.Filled ->
            drawPath(PathParser().parsePathString(element.d).toPath(), color)
          is HeroiconElement.Circle -> {
            drawCircle(color, radius = element.r, center = Offset(element.cx, element.cy), style = Stroke(strokeWidthPx))
          }
          is HeroiconElement.Line -> {
            drawLine(color, Offset(element.x1, element.y1), Offset(element.x2, element.y2), strokeWidthPx, cap = StrokeCap.Round)
          }
          is HeroiconElement.Rect -> {
            drawRect(color, topLeft = Offset(element.x, element.y), size = Size(element.width, element.height), style = Stroke(strokeWidthPx))
          }
        }
      }
    }
  }
}

private fun HeroiconAnimation.keyframesSpec(): KeyframesSpec<Float> = keyframes {
  val total = (duration * 1000).toInt()
  durationMillis = total
  val n = keyframes.size
  val step = if (n > 1) total / (n - 1) else total
  keyframes.forEachIndexed { index, value -> value at index * step }
}
