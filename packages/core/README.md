# @heroicons-animated/core

Framework-agnostic animated [Heroicons](https://heroicons.com) for web and vanilla JavaScript — the `lucide` equivalent of `heroicons-animated`. Powered by Motion's DOM `animate()`.

## Installation

```bash
# motion mode (JS)
pnpm add @heroicons-animated/core motion
```

## Usage

### Replace placeholders with `createIcons`

```html
<!-- anywhere in your markup -->
<i data-heroicon="beaker"></i>
```

```js
import { createIcons, icons } from "@heroicons-animated/core";

// motion mode (default) — animates on hover via Motion
createIcons({ icons });

// or CSS mode — no JS animation, just import the stylesheet
createIcons({ icons, mode: "css" });
```

For CSS mode, also import the shipped stylesheet:

```js
import "@heroicons-animated/core/heroicons-animated.css";
```

`createIcons` replaces every `[data-heroicon]` element with the matching SVG and attaches its hover animation.

### Create a single element

```js
import { createElement, Beaker } from "@heroicons-animated/core";

const svg = createElement(Beaker, { class: "size-6", stroke: "orange" });
document.body.appendChild(svg);
```

### Control animations imperatively

```js
import {
  createElement,
  animateIcon,
  revertIcon,
  Beaker,
} from "@heroicons-animated/core";

const svg = createElement(Beaker);
document.body.appendChild(svg);

svg.addEventListener("click", () => {
  animateIcon(svg, "beaker");
  setTimeout(() => revertIcon(svg, "beaker"), 1000);
});
```

## API

- `createElement(node, attrs?)` — build an SVG from an icon node.
- `createIcons({ icons, nameAttr?, attrs?, root?, mode? })` — replace placeholders (`mode: "css" | "motion"`).
- `attachAnimations(root?)` — wire hover animations on `[data-heroicon]` elements.
- `animateIcon(element, name)` / `revertIcon(element, name)` — imperative control.
- `icons` — all icon nodes, keyed by PascalCase name.
- `animations` — all animation specs, keyed by PascalCase name.

## License

MIT
