# HeroiconsAnimated (Jetpack Compose)

Animated [Heroicons](https://heroicons.com) for Jetpack Compose, powered by Compose's `Animatable` + `keyframes` animation specs. Icons render as Compose `Path`/shapes and animate on tap (and can be wired to hover).

## Installation

Publish the library or depend on it from your Gradle module:

```kotlin
// settings.gradle.kts
include(":heroicons-animated")

// app/build.gradle.kts
implementation(project(":heroicons-animated"))
```

## Usage

```kotlin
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
```

Icons are available as `Heroicons.beaker`, `Heroicons.heart`, etc., or via `Heroicons.all["beaker"]`.

## License

MIT
