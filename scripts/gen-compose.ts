/**
 * Generates the Jetpack Compose package: an Android/Compose Multiplatform-style
 * library of animated Heroicons. Icons render as Compose `Path`/shapes and
 * animate via Compose's `Animatable` + `keyframes` animation specs.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { loadIcons } from "./lib/gen";
import type { Node } from "./lib/gen";

const PKG_DIR = path.join(process.cwd(), "packages/jetpack-compose");
const KOTLIN_DIR = path.join(
  PKG_DIR,
  "src/main/kotlin/io/github/heroiconsanimated"
);

const ktString = (s: string) =>
  `"${s.replaceAll("\\", "\\\\").replaceAll('"', '\\"').replaceAll("$", "\\$")}"`;

const num = (v: string | undefined) => (v === undefined ? "0f" : `${v}f`);

const elementLiteral = ([tag, attrs]: Node): string => {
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
 * The animated Heroicon. Animates on tap (and can be wired to hover via the
 * [trigger] you call on enter).
 */
@Composable
fun Heroicon(
  data: HeroiconData,
  modifier: Modifier = Modifier,
  color: Color = Color.Unspecified,
  size: Dp = 28.dp,
  strokeWidth: Dp = 1.5.dp,
) {
  val rotation = remember { Animatable(0f) }
  val scale = remember { Animatable(1f) }
  val offsetX = remember { Animatable(0f) }
  val offsetY = remember { Animatable(0f) }
  val opacity = remember { Animatable(1f) }

  var trigger by remember { mutableIntStateOf(0) }

  LaunchedEffect(trigger) {
    val animation = data.animation ?: return@LaunchedEffect
    if (trigger == 0) return@LaunchedEffect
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
      ) { trigger++ }
      .graphicsLayer {
        rotationZ = rotation.value
        scaleX = scale.value
        scaleY = scale.value
        translationX = offsetX.value * size.toPx()
        translationY = offsetY.value * size.toPx()
        this.alpha = opacity.value
      },
  ) {
    val scaleFactor = size.toPx() / 24f
    val strokeWidthPx = strokeWidth.toPx()
    withTransform({ scale(scaleFactor, scaleFactor, pivot = Offset.Zero) }) {
      for (element in data.elements) {
        when (element) {
          is HeroiconElement.Path -> {
            val path = PathParser().parsePathString(element.d).toPath()
            drawPath(path, color, style = Stroke(strokeWidthPx, cap = StrokeCap.Round, join = StrokeJoin.Round))
          }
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
  keyframes.forEachIndexed { index, value -> at(value, index * step) }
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
