# Heroicons Animated for Rails

The `heroicon` helper renders an icon as inline SVG on the server. Its motion is CSS.

## Install

The gem isn't on RubyGems yet. Take it from Git, with Rails 7 or later:

```ruby
gem "heroicons_animated", git: "https://github.com/Aniket-508/heroicons-animated", glob: "packages/rails/*.gemspec"
```

Add the stylesheet to your layout. It works with Propshaft and Sprockets:

```erb
<%= stylesheet_link_tag "heroicons-animated" %>
```

## Usage

```erb
<button data-heroicon-trigger>
  <%= heroicon "bell", size: 20 %> Alerts
</button>

<%= heroicon "wrench", state: @job.status, label: "Build", class: "text-red-500" %>
```

An icon plays when the pointer is over it. To play it from a button around it, put `data-heroicon-trigger` on the button.

## Options

| Option | Default |  |
| --- | --- | --- |
| `size` | 24 | Width and height. |
| `color` | `currentColor` | The colour of the lines. |
| `stroke_width` | 1.5 | The width of the lines. |
| `trigger` | hover | `hover`, `mount` or `none`: what plays the icon. |
| `state` | idle | What the icon shows. |
| `label` | None | What screen readers say. Without it they skip the icon. |

Other options become attributes of the `<svg>`, as with `tag`. A name, trigger or state that doesn't exist raises an `ArgumentError`.

## States

24 icons, such as `wrench` and `lock-closed`, can show what the thing they stand for is doing: `waiting`, `working`, `failed` or `done`. An icon without states stays idle. See [Icon states](https://www.heroicons-animated.com/docs/guides/states).

## Reduced motion

Icons don't play for people who ask their system for less motion. A waiting or working icon only fades in and out.

## License

MIT
