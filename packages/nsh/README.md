# Heroicons Animated for NSH

316 animated [Heroicons](https://heroicons.com) for [Native Shell](https://github.com/longbridge/nsh) (NSH) apps, in Rust and TSX. NSH draws them as vectors, with no web view.

## Install

The crate isn't on crates.io yet. Take it from Git, with NSH 0.11 or later:

```toml
[dependencies]
heroicons-animated-nsh = { git = "https://github.com/Aniket-508/heroicons-animated" }
```

## In TSX

```tsx
import { Heroicon } from "heroicons-animated-nsh";

<Heroicon icon="arrow-path" size={20} label="Refresh" />;
```

`icon` takes the icon's name, which TypeScript checks.

## In Rust

```rust
use heroicons_animated_nsh::{heroicon, icons};
use nsh_core::prelude::*;

#[component]
fn Refresh() -> impl IntoElement {
    view().child(heroicon().icon(icons::arrow_path()).size(20.0).label("Refresh"))
}
```

## Props

| TSX | Rust |  |
| --- | --- | --- |
| `icon` | `icon` | The icon. |
| `size` | `size` | Width and height in points. Default 24. |
| `strokeWidth` | `stroke_width` | The width of the lines, of the 24 units the icon is wide. Default 1.5. |
| `color` | `color` | Default: the colour of the text around it. |
| `state` | `state` | `"idle"`, `"waiting"`, `"working"`, `"failed"` or `"done"`; `IconState` in Rust. 24 icons have states. |
| `hover` | `hover` | Plays the motion when it turns `true`, for a button around the icon. Default: follows the mouse. |
| `label` | `label` | What screen readers say. Without it the icon is hidden from them. |

Icons don't move when the system asks for less motion. A waiting or working icon only fades in and out.

## License

MIT
