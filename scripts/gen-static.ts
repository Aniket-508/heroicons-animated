/**
 * Generates the @heroicons-animated/static package (lucide-static equivalent):
 * self-contained animated SVG files + a sprite sheet.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import {
  COMMON_SVG_ATTRS,
  attrsToString,
  cssKeyframes,
  cssStylesheet,
  loadIcons,
  svgInner,
} from "./lib/gen";

const PKG_DIR = path.join(process.cwd(), "packages/static");
const ICONS_DIR = path.join(PKG_DIR, "icons");

const buildSvg = (name: string, inner: string, anim: { style: string }) => {
  const cls = `heroicon-${name}`;
  return [
    `<svg`,
    `  xmlns="${COMMON_SVG_ATTRS.xmlns}"`,
    `  viewBox="${COMMON_SVG_ATTRS.viewBox}"`,
    `  width="24"`,
    `  height="24"`,
    `  fill="none"`,
    `  stroke="currentColor"`,
    `  stroke-width="1.5"`,
    `  stroke-linecap="round"`,
    `  stroke-linejoin="round"`,
    `  class="${cls}"`,
    `>`,
    `  <style>`,
    `  .${cls} { display: inline-block; }`,
    anim.style,
    `  </style>`,
    inner,
    `</svg>`,
    ``,
  ].join("\n");
};

const main = () => {
  const icons = loadIcons();

  rmSync(PKG_DIR, { recursive: true, force: true });
  mkdirSync(ICONS_DIR, { recursive: true });

  const symbols: string[] = [];

  for (const icon of icons) {
    const anim = cssKeyframes(icon.animation, `heroicon-${icon.name}`);
    const inner = svgInner(icon.node);
    writeFileSync(
      path.join(ICONS_DIR, `${icon.name}.svg`),
      buildSvg(icon.name, inner, anim)
    );

    symbols.push(
      `  <symbol id="heroicon-${icon.name}" viewBox="${COMMON_SVG_ATTRS.viewBox}">${icon.node
        .map(([tag, attrs]) => `<${tag} ${attrsToString(attrs)} />`)
        .join("")}</symbol>`
    );
  }

  const sprite = [
    `<svg xmlns="${COMMON_SVG_ATTRS.xmlns}" style="display:none">`,
    ...symbols,
    `</svg>`,
    ``,
  ].join("\n");
  writeFileSync(path.join(PKG_DIR, "sprite.svg"), sprite);

  // Shared stylesheet: drop-in CSS animations for any element with the
  // `heroicon-<name>` class (used by React/Vue/Svelte/etc. too).
  writeFileSync(
    path.join(PKG_DIR, "heroicons-animated.css"),
    cssStylesheet(icons)
  );

  writeFileSync(
    path.join(PKG_DIR, "package.json"),
    `${JSON.stringify(
      {
        name: "@heroicons-animated/static",
        version: "0.1.0",
        description:
          "Static animated Heroicons (raw SVG files + sprite + CSS).",
        author: "Aniket-508",
        license: "MIT",
        homepage: "https://www.heroicons-animated.com",
        repository: {
          type: "git",
          url: "git+https://github.com/heroicons-animated/heroicons-animated.git",
          directory: "packages/static",
        },
        bugs: {
          url: "https://github.com/heroicons-animated/heroicons-animated/issues",
        },
        keywords: ["heroicons", "static", "svg", "icons", "animated", "sprite"],
        files: [
          "icons",
          "sprite.svg",
          "heroicons-animated.css",
          "README.md",
          "LICENSE",
        ],
      },
      null,
      2
    )}\n`
  );

  const count = icons.length;
  writeFileSync(
    path.join(PKG_DIR, "README.md"),
    `# @heroicons-animated/static

Static, self-contained animated [Heroicons](https://heroicons.com) as raw \`.svg\` files and a sprite sheet.

Each SVG embeds its own CSS keyframe animation, so it animates on hover with **no JavaScript** and no dependencies.

## Installation

\`\`\`bash
pnpm add @heroicons-animated/static
\`\`\`

## Usage

### Individual files

Each SVG is self-contained: copy it into your project and use it **inline** so the
hover animation and \`currentColor\` both work. Referencing the file via \`<img>\` will
render the icon but skip the CSS hover animation (the \`<img>\` boundary isolates it).

\`\`\`html
<!-- inline (recommended) — animates on hover -->
<svg width="24" height="24" …>…copy the file contents…</svg>
\`\`\`

Or import the raw markup at build time:

\`\`\`js
import beaker from "@heroicons-animated/static/icons/beaker.svg?raw";
\`\`\`

### Sprite

\`\`\`html
<svg><use href="sprite.svg#heroicon-beaker"></use></svg>
\`\`\`

## Animation

Each icon carries a hand-tuned keyframe animation (shake, pulse, ring, search,
draw, …) derived from the same Motion animations used by the framework packages.
Because the animation is pure CSS, it works anywhere SVG is supported.

## License

MIT
`
  );

  console.log(`Generated static package: ${count} icons + sprite.svg`);
};

main();
