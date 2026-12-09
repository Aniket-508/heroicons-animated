# @heroicons-animated/static

Static, self-contained animated [Heroicons](https://heroicons.com) as raw `.svg` files and a sprite sheet.

Each SVG embeds its own CSS keyframe animation, so it animates on hover with **no JavaScript** and no dependencies.

## Installation

```bash
pnpm add @heroicons-animated/static
```

## Usage

### Individual files

Each SVG is self-contained: copy it into your project and use it **inline** so the hover animation and `currentColor` both work. Referencing the file via `<img>` will render the icon but skip the CSS hover animation (the `<img>` boundary isolates it).

```html
<!-- inline (recommended) — animates on hover -->
<svg width="24" height="24" …>…copy the file contents…</svg>
```

Or import the raw markup at build time:

```js
import beaker from "@heroicons-animated/static/icons/beaker.svg?raw";
```

### Sprite

```html
<svg><use href="sprite.svg#heroicon-beaker"></use></svg>
```

## Animation

Each icon carries a hand-tuned keyframe animation (shake, pulse, ring, search, draw, …) derived from the same Motion animations used by the framework packages. Because the animation is pure CSS, it works anywhere SVG is supported.

## License

MIT
