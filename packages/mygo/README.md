# Heroicons Animated for MyGo

316 animated [Heroicons](https://heroicons.com) for [MyGo](https://github.com/egoist/mygo) apps. MyGo draws them as native vectors, with no web view.

## Install

You need Go 1.27.3 or later.

```bash
go get github.com/Aniket-508/heroicons-animated/packages/mygo/heroicons@main
```

## Usage

```go
package main

import (
	"github.com/Aniket-508/heroicons-animated/packages/mygo/heroicons"
	"github.com/egoist/mygo/ui"
)

func toolbar(c *ui.Context) {
	ui.Row(c).Gap(8).Children(func() {
		heroicons.ArrowPath.View(c, heroicons.Options{Size: 20, Label: "Refresh"})
	})
}
```

Every icon is a variable: `arrow-path` is `heroicons.ArrowPath`. An executable holds only the icons it names; `heroicons.All()` keeps all of them.

An icon plays once when the pointer enters it. `SVG` returns it at rest, for places that take an SVG, such as a menu.

## Options

| Field | Type | Default |  |
| --- | --- | --- | --- |
| `Size` | `float32` | 24 | Width and height in points. |
| `Color` | `ui.Color` | The text colour around it | The colour of the icon. |
| `StrokeWidth` | `float64` | 1.5 | The width of the lines, of the 24 units the icon is wide. |
| `State` | `State` | Idle | What the thing the icon stands for is doing. |
| `Hovered` | `bool` | false | Plays the motion as if the icon were hovered, for a button around it. |
| `Still` | `bool` | false | Ignores the pointer. |
| `Label` | `string` | None | What screen readers say. Without it the icon is a decoration. |

## States

24 icons, such as `Wrench` and `LockClosed`, can show what the thing they stand for is doing: `Waiting`, `Working`, `Failed` or `Done`. In any of these the icon doesn't follow the pointer. `HasStates` says whether an icon has them; one that doesn't stays idle.

```go
heroicons.Wrench.View(c, heroicons.Options{State: heroicons.Working})
```

Icons don't move when the system asks for less motion. A waiting or working icon only fades in and out.

## License

MIT
