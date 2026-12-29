# Heroicons Animated for Figma

The plugin adds an icon to the middle of the view as vectors, in the size, colour and stroke width you choose. Icons move in the plugin's window when you hover over them, but Figma gets them at rest.

## Install

The plugin isn't in the Figma Community yet. Build it from the repository:

```bash
pnpm install
pnpm --filter ./packages/figma build
```

In the Figma desktop app, choose **Plugins → Development → Import plugin from manifest** and pick `packages/figma/manifest.json`.

## License

MIT
