# Heroicons Animated for Blazor

`<Heroicon>` renders an icon as inline SVG. Its motion is CSS, so it works in every render mode without JavaScript.

## Install

The package isn't on NuGet yet. Clone the repository next to your app and reference the project, with .NET 8 or later:

```bash
dotnet add reference ../heroicons-animated/packages/blazor/src
```

Add the stylesheet to `App.razor`, or `index.html` in a WebAssembly app:

```html
<link
  rel="stylesheet"
  href="_content/HeroiconsAnimated.Blazor/heroicons-animated.css"
/>
```

And the namespace to `_Imports.razor`:

```razor
@using HeroiconsAnimated.Blazor
```

## Usage

```razor
<button data-heroicon-trigger>
    <Heroicon Icon="Heroicons.Bell" Size="20" /> Alerts
</button>

<Heroicon Icon="Heroicons.Wrench" State="HeroiconState.Working" Label="Build" />
```

Every icon is a property: `arrow-path` is `Heroicons.ArrowPath`. A trimmed app keeps only the icons it names; `Heroicons.ByName("arrow-path")` keeps all of them.

An icon plays when the pointer is over it. To play it from a button around it, put `data-heroicon-trigger` on the button.

## Parameters

| Option | Default |  |
| --- | --- | --- |
| `Size` | 24 | Width and height. |
| `Color` | `currentColor` | The colour of the lines. |
| `StrokeWidth` | 1.5 | The width of the lines. |
| `Trigger` | hover | `hover`, `mount` or `none`: what plays the icon. |
| `State` | idle | What the icon shows. |
| `Label` | None | What screen readers say. Without it they skip the icon. |

`Class` adds classes, and other attributes go to the `<svg>`.

## States

24 icons, such as `wrench` and `lock-closed`, can show what the thing they stand for is doing: `waiting`, `working`, `failed` or `done`. An icon without states stays idle. See [Icon states](https://www.heroicons-animated.com/docs/guides/states).

## Reduced motion

Icons don't play for people who ask their system for less motion. A waiting or working icon only fades in and out.

## License

MIT
