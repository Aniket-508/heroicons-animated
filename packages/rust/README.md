# Heroicons Animated for Rust

316 animated [Heroicons](https://heroicons.com) for any Rust program that can draw SVG. The crate works out each frame of an icon's motion and gives it as an SVG string, or as paths and transforms to draw yourself. It has no dependencies.

For Native Shell apps, use [`heroicons-animated-nsh`](../nsh), which draws the icons for you.

## Install

The crate isn't on crates.io yet. Take it from Git, with Rust 1.82 or later:

```toml
[dependencies]
heroicons-animated = { git = "https://github.com/Aniket-508/heroicons-animated" }
```

## Draw an icon

```rust
use heroicons_animated::{icons, Paint, State};

let heart = icons::heart();
let paint = Paint { color: "#e11d48".into(), ..Paint::default() };

let still = heart.still(State::Idle).svg(&paint);
let moving = heart.at(State::Idle, 120.0).svg(&paint); // 120 ms into its motion
```

Every icon is a function in `icons`: `arrow-path` is `icons::arrow_path()`. An executable holds only the icons it names. `ALL` and `by_name` keep all of them.

`Paint` sets the colour, the stroke width (1.5 of 24 units), the size and a prefix for ids. Give each icon its own `ids` when you inline several SVGs in one HTML page.

## Play its motion

A `Player` keeps the motion of one icon on screen. Tell it when the hover changes, and draw the frame it gives. It also says whether another frame follows, so an icon at rest costs nothing.

```rust
use heroicons_animated::{icons, Paint, Player};

let bell = icons::bell();
let mut player = Player::default();
player.hover(bell, true, 0.0); // milliseconds on your clock
let (frame, more) = player.frame(bell, 16.0);
let svg = frame.svg(&Paint::default()); // draw it, and ask again if `more`
```

`play` starts the motion without a hover. When the system asks for less motion, call `set_calm(true)`: a waiting or working icon then only fades in and out, and any other keeps still.

## States

24 icons, such as `wrench` and `lock_closed`, can show what the thing they stand for is doing: `Waiting`, `Working`, `Failed` or `Done`.

```rust
use heroicons_animated::{icons, Player, State};

let wrench = icons::wrench();
let mut player = Player::default();
player.set_state(wrench, State::Working, 0.0);
let (frame, more) = player.frame(wrench, 16.0);
```

`has_states` says whether an icon has them. One that doesn't stays idle.

## Draw it without SVG

`Frame` has public fields: a matrix and an opacity for the whole icon, and for each shape its path data, matrix, opacity, dashes and notch.

## License

MIT
