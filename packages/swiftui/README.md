# HeroiconsAnimated (SwiftUI)

Animated [Heroicons](https://heroicons.com) for SwiftUI, powered by SwiftUI keyframe animations. Icons render as stroke-based `Shape`s and animate on tap (iOS/watchOS/tvOS) or hover (macOS).

## Installation

Add the package via Xcode (File → Add Packages) or `Package.swift`:

```swift
.package(url: "https://github.com/Aniket-508/heroicons-animated.git", from: "1.0.0")
```

## Usage

```swift
import SwiftUI
import HeroiconsAnimated

struct ContentView: View {
  var body: some View {
    Heroicon(Heroicons.beaker, color: .orange, size: 32, strokeWidth: 2.5)
  }
}
```

Icons are available as `Heroicons.beaker`, `Heroicons.heart`, etc., or via `Heroicons.all["beaker"]`.

## License

MIT
