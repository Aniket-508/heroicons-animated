# Heroicons Animated for Qwik

The icons are inline components whose motion is CSS, so they add no JavaScript for the browser to load.

## Install

```bash
npm i @heroicons-animated/qwik
```

Import the stylesheet once, in `src/root.tsx`:

```tsx
import "@heroicons-animated/qwik/heroicons-animated.css";
```

## Usage

```tsx
import { component$ } from "@builder.io/qwik";
import { BellIcon } from "@heroicons-animated/qwik";

export const Alerts = component$(() => (
  <button data-heroicon-trigger type="button">
    <BellIcon size={20} /> Alerts
  </button>
));
```

An icon plays when the pointer is over it. To play it from a button around it, put `data-heroicon-trigger` on the button.

## Props

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `number \| string` | 24 | Width and height. |
| `color` | `string` | `currentColor` | The colour of the lines. |
| `strokeWidth` | `number \| string` | 1.5 | The width of the lines. |
| `trigger` | `"hover" \| "mount" \| "none"` | `"hover"` | What plays the icon. |
| `state` | `IconState` | `"idle"` | What the icon shows. |

Other props go to the `<svg>`. An icon is hidden from screen readers unless you give it an `aria-label`.

## States

24 icons, such as `wrench` and `lock-closed`, can show what the thing they stand for is doing: `waiting`, `working`, `failed` or `done`. An icon without states stays idle. See [Icon states](https://www.heroicons-animated.com/docs/guides/states).

## Reduced motion

Icons don't play for people who ask their system for less motion. A waiting or working icon only fades in and out.

## License

MIT
