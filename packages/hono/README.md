# @heroicons-animated/hono

Animated [Heroicons](https://heroicons.com) for [Hono](https://hono.dev) applications — the `@lucide/hono` equivalent of `heroicons-animated`. Icons are server-rendered JSX; the hover animation runs on the client via a tiny Motion-powered helper.

## Installation

```bash
pnpm add @heroicons-animated/hono motion
```

## Usage

```tsx
import { Beaker } from "@heroicons-animated/hono";
import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) =>
  c.html(<Beaker size={32} color="orange" strokeWidth={2} />)
);

export default app;
```

## Animating on the client

Two options:

### CSS (no JavaScript)

Icons already carry `heroicon heroicon-<name>` classes. Just import the stylesheet once and hover animates via CSS:

```ts
import "@heroicons-animated/hono/heroicons-animated.css";
```

### Motion (JavaScript)

Icons render with a `data-heroicon` attribute and an embedded animation spec. On the client (after hydration), call `attachAnimations()` to wire up the hover animation using Motion:

```ts
import { attachAnimations } from "@heroicons-animated/hono";

attachAnimations();
```

You can also trigger a single icon imperatively:

```ts
import { animateIcon, revertIcon } from "@heroicons-animated/hono";

const el = document.querySelector("[data-heroicon]");
animateIcon(el);
setTimeout(() => revertIcon(el), 1000);
```

## API

- `createHeroicon(iconData)` — create a custom icon component.
- `Icon` — low-level icon renderer.
- `attachAnimations(root?)`, `animateIcon(el)`, `revertIcon(el)` — client helpers.

## License

MIT
