<a href="https://vercel.com/oss">
  <img alt="Vercel OSS Program" src="https://vercel.com/oss/program-badge-2026.svg" />
</a>
<br />

## `heroicons-animated` is beautifully animated heroicons.

![preview](./apps/web/public/og.png)

**Demo** → [heroicons-animated](https://www.heroicons-animated.com)

**Sponsorship** → [heroicons-animated/sponsorship](https://github.com/sponsors/Aniket-508)

## Project Structure

```
heroicons-animated/
├── apps/web/                      # Website and docs (Blume)
├── packages/
│   ├── react/                     # @heroicons-animated/react
│   ├── vue/                       # @heroicons-animated/vue
│   ├── svelte/                    # @heroicons-animated/svelte
│   ├── solid/                     # @heroicons-animated/solid
│   ├── angular/                   # @heroicons-animated/angular
│   ├── react-native/              # @heroicons-animated/react-native
│   ├── preact/                    # @heroicons-animated/preact
│   ├── astro/                     # @heroicons-animated/astro
│   ├── hono/                      # @heroicons-animated/hono
│   ├── core/                      # @heroicons-animated/core (vanilla JS)
│   ├── static/                    # @heroicons-animated/static (raw SVG)
│   ├── swiftui/                   # HeroiconsAnimated (Swift Package)
│   ├── jetpack-compose/           # Jetpack Compose library
│   ├── flutter/                   # heroicons_animated
│   ├── rust/                      # heroicons-animated (Rust crate)
│   ├── nsh/                       # heroicons-animated-nsh (Native Shell)
│   ├── mygo/                      # MyGo package
│   ├── nsgo/                      # NSGo package
│   ├── qwik/                     # @heroicons-animated/qwik
│   ├── nuxt/                     # @heroicons-animated/nuxt (Nuxt module)
│   ├── laravel/                  # heroicons-animated/laravel (Blade)
│   ├── rails/                    # heroicons_animated (Ruby gem)
│   ├── blazor/                   # HeroiconsAnimated.Blazor (.NET)
│   ├── vscode/                   # VS Code extension
│   ├── figma/                    # Figma plugin
│   └── codemod/                  # @heroicons-animated/codemod
```

## Packages & animation engines

Every web package offers **two animation engines**, selectable per icon:

- **CSS** (`mode="css"`, the zero-dependency default) — pure CSS keyframes.
- **Motion / JS** (`mode="motion"`) — the Motion library (or the platform's motion-equivalent).

| Package | CSS mode | Motion mode |
| --- | --- | --- |
| `@heroicons-animated/react` | shared CSS¹ | [`motion`](https://motion.dev) |
| `@heroicons-animated/preact` | CSS keyframes (default) | [`motion`](https://motion.dev) |
| `@heroicons-animated/vue` | shared CSS¹ | [`motion-v`](https://motion.dev) |
| `@heroicons-animated/svelte` | CSS keyframes (default) | [`motion`](https://motion.dev) |
| `@heroicons-animated/solid` | shared CSS¹ | [`solid-motionone`](https://motion.dev) |
| `@heroicons-animated/angular` | CSS keyframes (default) | [`@angular/animations`](https://angular.dev/guide/animations) |
| `@heroicons-animated/hono` | CSS keyframes | [`motion`](https://motion.dev) (client) |
| `@heroicons-animated/core` | CSS keyframes | [`motion`](https://motion.dev) (DOM `animate()`) |
| `@heroicons-animated/static` | CSS keyframes (raw SVG, zero deps) | — |
| `@heroicons-animated/react-native` | — | [`react-native-reanimated`](https://docs.swmansion.com/react-native-reanimated/) |
| `HeroiconsAnimated` (SwiftUI) | — | SwiftUI keyframes |
| Jetpack Compose | — | Compose `Animatable` + `keyframes` |
| `heroicons_animated` (Flutter) | — | Flutter `AnimationController` |
| [`heroicons-animated`](packages/rust) (Rust) | — | None: each frame as SVG or paths |
| [`heroicons-animated-nsh`](packages/nsh) | — | NSH canvas |
| [`packages/mygo/heroicons`](packages/mygo) | — | MyGo frames |
| [`packages/nsgo/heroicons`](packages/nsgo) | — | NSGo frames |
| [`@heroicons-animated/qwik`](packages/qwik) | CSS keyframes | — |
| [`@heroicons-animated/nuxt`](packages/nuxt) | — | [`motion-v`](https://motion.dev) |
| [`heroicons-animated/laravel`](packages/laravel) | CSS keyframes | — |
| [`heroicons_animated`](packages/rails) (Rails) | CSS keyframes | — |
| [`HeroiconsAnimated.Blazor`](packages/blazor) | CSS keyframes | — |

¹ React, Vue and Solid default to Motion. For a CSS-only animation, import the shared `heroicons-animated.css` (from `@heroicons-animated/static`, `core`, `hono`, or `preact`) and add the `heroicon-<name>` class to the rendered SVG — it works with any framework (or plain HTML).

The shared `heroicons-animated.css` stylesheet lets you animate **any** SVG by adding the `heroicon-<name>` class — no framework required.

## Installation

### React

```bash
pnpm add @heroicons-animated/react motion
```

```tsx
import { BeakerIcon } from "@heroicons-animated/react";

export default function App() {
  return (
    <>
      <BeakerIcon className="size-6" />
    </>
  );
}
```

### Vue

```bash
pnpm add @heroicons-animated/vue motion-v
```

```vue
<script setup>
import { BeakerIcon } from "@heroicons-animated/vue";
</script>

<template>
  <BeakerIcon :size="32" color="orange" :stroke-width="2.5" />
</template>
```

### Svelte

```bash
pnpm add @heroicons-animated/svelte
```

```svelte
<script>
  import { Beaker } from '@heroicons-animated/svelte'
</script>

<Beaker size={32} color="orange" strokeWidth={2.5} />
```

### Solid

```bash
pnpm add @heroicons-animated/solid solid-motionone
```

```tsx
import { BeakerIcon } from "@heroicons-animated/solid";

function App() {
  return <BeakerIcon size={32} color="orange" strokeWidth={2.5} />;
}
```

### Angular

```bash
pnpm add @heroicons-animated/angular
```

```typescript
import { BeakerIcon } from "@heroicons-animated/angular";

@Component({
  imports: [BeakerIcon],
  template: `<ha-beaker [size]="32" color="orange" [strokeWidth]="2.5" />`,
})
export class AppComponent {}
```

### React Native

```bash
pnpm add @heroicons-animated/react-native
```

```tsx
import { BeakerIcon } from "@heroicons-animated/react-native";

export default function App() {
  return <BeakerIcon size={32} color="orange" strokeWidth={2.5} />;
}
```

### Preact

```bash
pnpm add @heroicons-animated/preact
```

```tsx
import { BeakerIcon } from "@heroicons-animated/preact";

function App() {
  return <BeakerIcon class="size-6" />;
}
```

### Astro

```bash
pnpm add @heroicons-animated/astro
```

```astro
---
import { BeakerIcon } from "@heroicons-animated/astro";
---

<BeakerIcon size={32} color="orange" strokeWidth={2.5} />
```

### Flutter

```yaml
dependencies:
  heroicons_animated:
    git:
      url: https://github.com/Aniket-508/heroicons-animated.git
      path: packages/flutter
```

```dart
import 'package:flutter/material.dart';
import 'package:heroicons_animated/heroicons_animated.dart';

HeroiconAnimatedIcon(
  icon: beaker,
  size: 32,
  color: Colors.orange,
  trigger: AnimationTrigger.onTap,
);
```

### Hono

```bash
pnpm add @heroicons-animated/hono motion
```

```tsx
import { Beaker } from "@heroicons-animated/hono";
import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) =>
  c.html(<Beaker size={32} color="orange" strokeWidth={2} />)
);
```

Icons render server-side; call `attachAnimations()` on the client (with `motion`) to wire up hover animations.

### Vanilla JS (core)

```bash
pnpm add @heroicons-animated/core motion
```

```html
<i data-heroicon="beaker"></i>
```

```js
import { createIcons, icons } from "@heroicons-animated/core";

createIcons({ icons });
```

### Static SVG

```bash
pnpm add @heroicons-animated/static
```

```html
<!-- self-contained animated SVG, no JavaScript required -->
<svg width="24" height="24" …>…copy icons/beaker.svg…</svg>
```

### SwiftUI

```swift
// Package.swift
.package(url: "https://github.com/Aniket-508/heroicons-animated.git", from: "1.0.0")
```

```swift
import SwiftUI
import HeroiconsAnimated

Heroicon(.beaker, color: .orange, size: 32, strokeWidth: 2.5)
```

### Jetpack Compose

```kotlin
import io.github.heroiconsanimated.Heroicon
import io.github.heroiconsanimated.Heroicons

Heroicon(
  data = Heroicons.beaker,
  color = Color(0xFFF97316),
  size = 32.dp,
  strokeWidth = 2.5.dp,
)
```

### Rust

```rust
use heroicons_animated::{icons, Paint, State};

let svg = icons::beaker().at(State::Idle, 120.0).svg(&Paint::default());
```

### NSH

```tsx
import { Heroicon } from "heroicons-animated-nsh";

<Heroicon icon="beaker" size={32} />;
```

### MyGo and NSGo

```go
heroicons.Beaker.View(c, heroicons.Options{Size: 32}) // MyGo
heroicons.Beaker.View(heroicons.Options{Size: 32})    // NSGo
```

## Star History

<a href="https://www.star-history.com/?repos=heroicons-animated%2Fheroicons-animated&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=Aniket-508/heroicons-animated&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=Aniket-508/heroicons-animated&type=date&legend=top-left" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=Aniket-508/heroicons-animated&type=date&legend=top-left" />
 </picture>
</a>

## Contributing

We welcome contributions to `heroicons-animated`! Please read our [contributing guidelines](CONTRIBUTING.md) on how to submit improvements and new icons.

## Credits

- Original project: [lucide-animated](https://lucide-animated.com/) by [@pqoqubbw](https://x.com/pqoqubbw)
- Heroicons: [heroicons.com](https://heroicons.com)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

If you have any questions or just want to say hi, feel free to reach out to me on X 👉 [@alaymanguy](https://x.com/alaymanguy).
