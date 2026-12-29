# Heroicons Animated for VS Code

The extension adds a panel with every icon. Search, then click one to insert it at the cursor with the import it needs.

## Install

The extension isn't on the Marketplace yet. Build it from the repository:

```bash
pnpm install
pnpm --filter ./packages/vscode build
cd packages/vscode && pnpm run package --out heroicons-animated.vsix
code --install-extension heroicons-animated.vsix
```

## What it inserts

It goes by the file's language: Vue, Svelte, Astro, Blade, ERB and Razor files get their own component. In JavaScript and TypeScript it goes by the Heroicons Animated package in the nearest `package.json`, and uses React if there is none. Everything else gets the SVG.

To choose yourself, set `heroiconsAnimated.framework`, for all files or for one language.

The SVG, Blade, ERB, Razor, Qwik, Preact and Hono icons need the package's stylesheet to move.

## License

MIT
