# Heroicons Animated codemod

The codemod moves a React app's icons from `lucide-react`, `@heroicons/react/24/outline` or `react-feather` to [`@heroicons-animated/react`](https://www.heroicons-animated.com/docs/frameworks/react).

## Usage

See what would change:

```bash
npx @heroicons-animated/codemod src
```

Then change the files and install the icons:

```bash
npx @heroicons-animated/codemod src --write
npm i @heroicons-animated/react motion
```

`--from lucide`, `--from heroicons` or `--from feather` moves one library only.

## What changes

```diff
-import { Search } from "lucide-react";
+import { MagnifyingGlassIcon as Search } from "@heroicons-animated/react";

-<Search className="size-5" />
+<Search size={20} aria-hidden="true" className="size-5" />
```

Icons keep the name your code gives them. `size` comes from the old `size`, from Tailwind classes such as `size-5` or `h-5 w-5`, or is 24, the default of Lucide and Feather.

## What to check

The codemod lists what it left alone and what needs a look:

- **Icons with no match** stay in their old import. Solid Heroicons stay too, because these icons are outlines.
- **Sizes it can't read**, such as `md:size-6` or a class from a function.
- **Props these icons don't take**, such as `strokeWidth` and `color`.
- **Icons passed as values**, such as `{ icon: Search }`.

These icons sit in a `<div>`, where the old ones were a bare `<svg>`. Check icons inside a line of text.

## License

MIT
