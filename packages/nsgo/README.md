# Heroicons Animated for NSGo

316 animated [Heroicons](https://heroicons.com) for [NSGo](https://github.com/nsgo-dev/nsgo) apps. NSGo draws them as native vectors, with no web view.

## Install

You need Go 1.27.5 or later.

```bash
go get github.com/Aniket-508/heroicons-animated/packages/nsgo/heroicons@main
```

## Usage

```go
package main

import (
	"github.com/Aniket-508/heroicons-animated/packages/nsgo/heroicons"
	"github.com/nsgo-dev/nsgo/core"
)

func toolbar(*core.Scope) core.Node {
	return core.View{Children: []core.Node{
		heroicons.ArrowPath.View(heroicons.Options{Size: 20, Label: "Refresh"}),
	}}
}
```

Every icon is a variable: `arrow-path` is `heroicons.ArrowPath`. An executable holds only the icons it names; `heroicons.All()` keeps all of them.

An icon plays once when the pointer enters it. `SVG` returns it at rest, for places that take an SVG, such as a menu.

## Options

| Field | Type | Default |  |
| --- | --- | --- | --- |
| `Size` | `core.Points` | 24 | Width and height in points. |
| `Color` | `core.Color` | The text colour around it | The colour of the icon. |
| `StrokeWidth` | `float64` | 1.5 | The width of the lines, of the 24 units the icon is wide. |
| `State` | `func() State` | Idle | What the thing the icon stands for is doing. |
| `Hovered` | `func() bool` | nil | Plays the motion as if the icon were hovered, for a button around it. |
| `Still` | `bool` | false | Ignores the pointer. |
| `Label` | `string` | None | What screen readers say. Without it the icon is a decoration. |
| `TestID` | `string` | None | Names the view for tests. |

## States

24 icons, such as `Wrench` and `LockClosed`, can show what the thing they stand for is doing: `Waiting`, `Working`, `Failed` or `Done`. In any of these the icon doesn't follow the pointer. `HasStates` says whether an icon has them; one that doesn't stays idle.

```go
heroicons.Wrench.View(heroicons.Options{
	State: func() heroicons.State { return status.Get() },
})
```

Icons don't move when the system asks for less motion. A waiting or working icon only fades in and out.

## License

MIT
