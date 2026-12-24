/**
 * Generates the Jetpack Compose package: an Android/Compose Multiplatform-style
 * library of animated Heroicons. Icons render as Compose `Path`/shapes and
 * animate via Compose's `Animatable` + `keyframes` animation specs.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { loadIcons } from "./lib/gen";
import type { Node } from "./lib/gen";
import { CHANNELS, DRAWN_STATES, iconsWithStates } from "./lib/states";
import type { StateDrawing, StateMotion } from "./lib/states";

const PKG_DIR = path.join(process.cwd(), "packages/jetpack-compose");
const KOTLIN_DIR = path.join(
  PKG_DIR,
  "src/main/kotlin/io/github/heroiconsanimated"
);

const ktString = (s: string) =>
  `"${s.replaceAll("\\", "\\\\").replaceAll('"', '\\"').replaceAll("$", "\\$")}"`;

const num = (v: string | undefined) => (v === undefined ? "0f" : `${v}f`);

const elementLiteral = ([tag, attrs]: Node): string => {
  if (tag === "path" && attrs.fill === "currentColor") {
    return `HeroiconElement.Filled(${ktString(attrs.d ?? "")})`;
  }
  if (tag === "path") return `HeroiconElement.Path(${ktString(attrs.d ?? "")})`;
  if (tag === "circle") {
    return `HeroiconElement.Circle(cx = ${num(attrs.cx)}, cy = ${num(attrs.cy)}, r = ${num(attrs.r)})`;
  }
  if (tag === "line") {
    return `HeroiconElement.Line(x1 = ${num(attrs.x1)}, y1 = ${num(attrs.y1)}, x2 = ${num(attrs.x2)}, y2 = ${num(attrs.y2)})`;
  }
  if (tag === "rect") {
    return `HeroiconElement.Rect(x = ${num(attrs.x)}, y = ${num(attrs.y)}, width = ${num(attrs.width)}, height = ${num(attrs.height)})`;
  }
  return `HeroiconElement.Path(${ktString(attrs.d ?? "")})`;
};

const propEnum = (prop: string) =>
  ({
    rotate: "Rotate",
    scale: "Scale",
    x: "TranslateX",
    translateX: "TranslateX",
    y: "TranslateY",
    translateY: "TranslateY",
    opacity: "Opacity",
    pathLength: "Opacity",
  })[prop] ?? "Scale";

const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

const stateMotion = (motion: StateMotion): string => {
  const channels = CHANNELS.flatMap((channel) => {
    const values = motion[channel];
    return values
      ? [
          `${channel} = listOf(${values.map((value) => `${value}f`).join(", ")})`,
        ]
      : [];
  });
  return `HeroiconStateMotion(${[
    `duration = ${motion.duration}f`,
    ...channels,
    ...(motion.delay ? [`delay = ${motion.delay}f`] : []),
    ...(motion.loop ? ["loop = true"] : []),
    ...(motion.ease
      ? [`ease = HeroiconStateEase.${capitalize(motion.ease)}`]
      : []),
  ].join(", ")})`;
};

const stateDrawing = ({ motion, notch, parts }: StateDrawing): string => {
  const list = parts.map(
    (part) =>
      `HeroiconStatePart(${[
        ktString(part.d),
        ...(part.dashed ? ["dashed = true"] : []),
        ...(part.notched ? ["notched = true"] : []),
        ...(part.origin
          ? [`origin = Offset(${part.origin[0]}f, ${part.origin[1]}f)`]
          : []),
        ...(part.motion ? [`motion = ${stateMotion(part.motion)}`] : []),
        ...(part.length ? [`length = ${part.length}f`] : []),
      ].join(", ")})`
  );
  return `HeroiconStateDrawing(${[
    `listOf(${list.join(", ")})`,
    ...(motion ? [`motion = ${stateMotion(motion)}`] : []),
    ...(notch
      ? [
          `notch = HeroiconStateNotch(Offset(${notch.cx}f, ${notch.cy}f), ${notch.r}f)`,
        ]
      : []),
  ].join(", ")})`;
};

const main = () => {
  const icons = loadIcons();

  rmSync(PKG_DIR, { recursive: true, force: true });
  mkdirSync(KOTLIN_DIR, { recursive: true });

  // Heroicon.kt (model + composable)
  writeFileSync(
    path.join(KOTLIN_DIR, "Heroicon.kt"),
    `package io.github.heroiconsanimated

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
`
  );

  // HeroiconState.kt (what the icons with states show)
  writeFileSync(
    path.join(KOTLIN_DIR, "HeroiconState.kt"),
    `package io.github.heroiconsanimated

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
`
  );

  // HeroiconStates.kt (generated drawings)
  writeFileSync(
    path.join(KOTLIN_DIR, "HeroiconStates.kt"),
    `package io.github.heroiconsanimated

import androidx.compose.ui.geometry.Offset

/** Generated drawings of the icons with states, by icon name. */
internal object HeroiconStates {
${iconsWithStates(icons)
  .map(
    ({ drawings, icon }) =>
      `  private val ${icon.name.replaceAll("-", "_")} by lazy {
    mapOf(
${DRAWN_STATES.map(
  (state) =>
    `      HeroiconState.${capitalize(state)} to ${stateDrawing(drawings[state])},`
).join("\n")}
    )
  }`
  )
  .join("\n\n")}

  val all: Map<String, Map<HeroiconState, HeroiconStateDrawing>> by lazy {
    mapOf(
${iconsWithStates(icons)
  .map(
    ({ icon }) =>
      `      ${ktString(icon.name)} to ${icon.name.replaceAll("-", "_")},`
  )
  .join("\n")}
    )
  }
}
`
  );

  // Heroicons.kt (generated catalog)
  const entries = icons
    .map((icon) => {
      const elements = icon.node.map(elementLiteral).join(",\n      ");
      const keyframes = `listOf(${icon.animation.keyframes.map((v) => `${v}f`).join(", ")})`;
      const anim = `HeroiconAnimation(HeroiconAnimationProperty.${propEnum(icon.animation.prop)}, ${keyframes}, ${icon.animation.duration}f)`;
      return `  val ${icon.name.replaceAll("-", "_")}: HeroiconData = HeroiconData(
    name = ${ktString(icon.name)},
    elements = listOf(
      ${elements}
    ),
    animation = ${anim},
  )`;
    })
    .join("\n\n");

  writeFileSync(
    path.join(KOTLIN_DIR, "Heroicons.kt"),
    `package io.github.heroiconsanimated

/** Generated catalog of all animated Heroicons. */
object Heroicons {
${entries}

  /** All icons keyed by name. */
  val all: Map<String, HeroiconData> = mapOf(
${icons.map((i) => `    ${ktString(i.name)} to ${i.name.replaceAll("-", "_")},`).join("\n")}
  )
}
`
  );

  // AndroidManifest.xml
  mkdirSync(path.join(PKG_DIR, "src/main"), { recursive: true });
  writeFileSync(
    path.join(PKG_DIR, "src/main/AndroidManifest.xml"),
    `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android" />
`
  );

  // Gradle files
  mkdirSync(path.join(PKG_DIR, "gradle"), { recursive: true });
  writeFileSync(
    path.join(PKG_DIR, "gradle.properties"),
    `org.gradle.jvmargs=-Xmx2048m
android.useAndroidX=true
kotlin.code.style=official
`
  );

  writeFileSync(
    path.join(PKG_DIR, "settings.gradle.kts"),
    `pluginManagement {
  repositories {
    google()
    mavenCentral()
    gradlePluginPortal()
  }
}

dependencyResolutionManagement {
  repositories {
    google()
    mavenCentral()
  }
}

rootProject.name = "heroicons-animated-compose"
`
  );

  writeFileSync(
    path.join(PKG_DIR, "gradle/libs.versions.toml"),
    `[versions]
agp = "8.7.3"
kotlin = "2.1.0"
composeBom = "2024.12.01"

[libraries]
compose-bom = { group = "androidx.compose", name = "compose-bom", version.ref = "composeBom" }
compose-ui = { group = "androidx.compose.ui", name = "ui" }
compose-ui-graphics = { group = "androidx.compose.ui", name = "ui-graphics" }
compose-animation = { group = "androidx.compose.animation", name = "animation" }
compose-foundation = { group = "androidx.compose.foundation", name = "foundation" }

[plugins]
android-library = { id = "com.android.library", version.ref = "agp" }
kotlin-android = { id = "org.jetbrains.kotlin.android", version.ref = "kotlin" }
kotlin-compose = { id = "org.jetbrains.kotlin.plugin.compose", version.ref = "kotlin" }
`
  );

  writeFileSync(
    path.join(PKG_DIR, "build.gradle.kts"),
    `plugins {
  alias(libs.plugins.android.library)
  alias(libs.plugins.kotlin.android)
  alias(libs.plugins.kotlin.compose)
}

android {
  namespace = "io.github.heroiconsanimated"
  compileSdk = 35

  defaultConfig {
    minSdk = 21
  }

  compileOptions {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
  }

  kotlinOptions {
    jvmTarget = "17"
  }

  buildFeatures {
    compose = true
  }
}

dependencies {
  implementation(platform(libs.compose.bom))
  implementation(libs.compose.ui)
  implementation(libs.compose.ui.graphics)
  implementation(libs.compose.animation)
  implementation(libs.compose.foundation)
}
`
  );

  writeFileSync(
    path.join(PKG_DIR, "README.md"),
    `# HeroiconsAnimated (Jetpack Compose)

Animated [Heroicons](https://heroicons.com) for Jetpack Compose, powered by
Compose's \`Animatable\` + \`keyframes\` animation specs. Icons render as Compose
\`Path\`/shapes and animate on tap (and can be wired to hover).

## Installation

Publish the library or depend on it from your Gradle module:

\`\`\`kotlin
// settings.gradle.kts
include(":heroicons-animated")

// app/build.gradle.kts
implementation(project(":heroicons-animated"))
\`\`\`

## Usage

\`\`\`kotlin
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import io.github.heroiconsanimated.Heroicon
import io.github.heroiconsanimated.Heroicons

@Composable
fun Example() {
  Heroicon(
    data = Heroicons.beaker,
    modifier = Modifier,
    color = Color(0xFFF97316),
    size = 32.dp,
    strokeWidth = 2.5.dp,
  )
}
\`\`\`

Icons are available as \`Heroicons.beaker\`, \`Heroicons.heart\`, etc., or via
\`Heroicons.all["beaker"]\`.

## License

MIT
`
  );

  console.log(`Generated jetpack-compose package: ${icons.length} icons`);
};

main();
