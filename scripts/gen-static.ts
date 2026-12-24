/**
 * Generates the @heroicons-animated/static package (lucide-static equivalent):
 * self-contained animated SVG files + a sprite sheet.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import {
  attrsToString,
  clearPackage,
  COMMON_SVG_ATTRS,
  cssKeyframes,
  cssStylesheet,
  loadIcons,
  svgAttrs,
  svgInner,
  writeManifest,
} from "./lib/gen";
import { DRAWN_STATES, iconsWithStates, stateMarkup } from "./lib/states";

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
    `  @media (prefers-reduced-motion: reduce) { .${cls} { animation: none !important; } }`,
    `  </style>`,
    inner,
    `</svg>`,
    ``,
  ].join("\n");
};

const STATES_DIR = path.join(PKG_DIR, "states");

/** An icon in one state, playing on its own. */
const stateSvg = (markup: string): string =>
  `<svg ${svgAttrs({ height: "24", width: "24" })}>${markup}</svg>\n`;

const main = () => {
  const icons = loadIcons();

  clearPackage(PKG_DIR);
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

  mkdirSync(STATES_DIR, { recursive: true });
  for (const { drawings, icon } of iconsWithStates(icons)) {
    for (const state of DRAWN_STATES) {
      writeFileSync(
        path.join(STATES_DIR, `${icon.name}-${state}.svg`),
        stateSvg(stateMarkup(icon.name, state, drawings[state]))
      );
    }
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

  writeManifest(PKG_DIR, {
    name: "@heroicons-animated/static",
    version: "0.1.0",
    description: "Static animated Heroicons (raw SVG files + sprite + CSS).",
    author: "Aniket-508",
    license: "MIT",
    homepage: "https://www.heroicons-animated.com",
    repository: {
      type: "git",
      url: "git+https://github.com/Aniket-508/heroicons-animated.git",
      directory: "packages/static",
    },
    bugs: {
      url: "https://github.com/Aniket-508/heroicons-animated/issues",
    },
    keywords: ["heroicons", "static", "svg", "icons", "animated", "sprite"],
    files: [
      "icons",
      "states",
      "sprite.svg",
      "heroicons-animated.css",
      "README.md",
      "LICENSE",
    ],
    scripts: {
      prepack: "cp ../../LICENSE . 2>/dev/null || true",
      postpack: "rm -f LICENSE 2>/dev/null || true",
    },
  });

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

### Triggers

Inline icons play on hover. Add \`data-heroicon-trigger\` to a button or link to
have it play the icon inside, on hover and keyboard focus. On the \`<svg>\`,
\`data-trigger="mount"\` plays it once as it appears, and \`data-trigger="none"\`
keeps it still.

### States

\`states/<name>-<state>.svg\` shows 24 of the icons as \`waiting\`, \`working\`,
\`failed\` or \`done\`. They play on their own, in an \`<img>\` too:

\`\`\`html
<img src="states/wrench-working.svg" alt="Working" />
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
