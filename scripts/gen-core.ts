/**
 * Generates the @heroicons-animated/core package (the `lucide` equivalent):
 * a framework-agnostic runtime that replaces `[data-heroicon]` placeholders
 * and animates them on hover via Motion's DOM `animate()`.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import {
  clearPackage,
  cssStylesheet,
  loadIcons,
  writeManifest,
} from "./lib/gen";
import type { Node, SimpleAnimation } from "./lib/gen";

const PKG_DIR = path.join(process.cwd(), "packages/core");
const SRC_DIR = path.join(PKG_DIR, "src");
const ICONS_DIR = path.join(SRC_DIR, "icons");
const PUBLIC_DIR = path.join(PKG_DIR, "public");

const attrsToTs = (attrs: Node[1]): string => {
  const entries = Object.entries(attrs);
  if (entries.length === 0) return "{}";
  return `{ ${entries.map(([k, v]) => `"${k}": ${JSON.stringify(v)}`).join(", ")} }`;
};

const nodeToTs = (nodes: Node[]): string =>
  `[\n${nodes.map(([tag, attrs]) => `  ["${tag}", ${attrsToTs(attrs)}],`).join("\n")}\n]`;

const iconFile = (
  pascal: string,
  nodes: Node[],
  anim: SimpleAnimation
): string =>
  `import type { IconAnimation, IconNode } from "../types";

export const ${pascal}: IconNode = ${nodeToTs(nodes)};

export const ${pascal}Animation: IconAnimation = ${JSON.stringify(anim)};
`;

const main = () => {
  const icons = loadIcons();

  clearPackage(PKG_DIR);
  mkdirSync(ICONS_DIR, { recursive: true });
  mkdirSync(PUBLIC_DIR, { recursive: true });

  // CSS animation option (import `heroicons-animated.css`).
  writeFileSync(
    path.join(PUBLIC_DIR, "heroicons-animated.css"),
    cssStylesheet(icons)
  );

  // Per-icon files
  for (const icon of icons) {
    writeFileSync(
      path.join(ICONS_DIR, `${icon.name}.ts`),
      iconFile(icon.pascal, icon.node, icon.animation)
    );
  }

  // Barrel
  const reexports = icons
    .map(
      (i) => `export { ${i.pascal}, ${i.pascal}Animation } from "./${i.name}";`
    )
    .join("\n");
  const imports = icons
    .map(
      (i) => `import { ${i.pascal}, ${i.pascal}Animation } from "./${i.name}";`
    )
    .join("\n");
  const iconsMap = icons.map((i) => `  ${i.pascal},`).join("\n");
  const animationsMap = icons
    .map((i) => `  ${i.pascal}: ${i.pascal}Animation,`)
    .join("\n");

  writeFileSync(
    path.join(ICONS_DIR, "index.ts"),
    `import type { IconAnimation, IconNode } from "../types";

${imports}

${reexports}

export const icons: Record<string, IconNode> = {
${iconsMap}
};

export const animations: Record<string, IconAnimation> = {
${animationsMap}
};
`
  );

  // Static runtime files
  writeFileSync(
    path.join(SRC_DIR, "types.ts"),
    `export type SVGAttributes = Record<string, string | number>;

export type IconNode = [tag: string, attrs: SVGAttributes][];

export interface IconAnimation {
  prop: string;
  keyframes: (number | string)[];
  duration: number;
}

export interface IconProps {
  color?: string;
  size?: string | number;
  strokeWidth?: string | number;
  class?: string;
  [key: string]: unknown;
}
`
  );

  writeFileSync(
    path.join(SRC_DIR, "default-attributes.ts"),
    `import type { SVGAttributes } from "./types";

export const defaultAttributes: SVGAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 1.5,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
};
`
  );

  writeFileSync(
    path.join(SRC_DIR, "create-element.ts"),
    `import { defaultAttributes } from "./default-attributes";
import type { IconNode, SVGAttributes } from "./types";

const createSVGElement = ([tag, attrs, children]: [
  string,
  SVGAttributes,
  IconNode?,
]): SVGElement => {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);

  for (const [name, value] of Object.entries(attrs)) {
    element.setAttribute(name, String(value));
  }

  if (children?.length) {
    for (const child of children) {
      element.append(createSVGElement(child));
    }
  }

  return element;
};

/**
 * Creates an SVG element from an icon node.
 * @param node Icon node (array of [tag, attrs] tuples).
 * @param attrs Optional attributes merged over the defaults.
 */
export const createElement = (node: IconNode, attrs: SVGAttributes = {}): SVGElement =>
  createSVGElement(["svg", { ...defaultAttributes, ...attrs }, node]);
`
  );

  writeFileSync(
    path.join(SRC_DIR, "replace-element.ts"),
    `import { createElement } from "./create-element";
import { defaultAttributes } from "./default-attributes";
import type { IconNode, SVGAttributes } from "./types";

export const toPascalCase = (name: string): string =>
  name
    .split("-")
    .map((part) => (part.length ? part[0].toUpperCase() + part.slice(1) : part))
    .join("");

interface ReplaceElementOptions {
  nameAttr: string;
  icons: Record<string, IconNode>;
  attrs: SVGAttributes;
}

/**
 * Replaces a placeholder element with its animated icon SVG.
 */
export const replaceElement = (
  element: Element,
  { nameAttr, icons, attrs }: ReplaceElementOptions,
): SVGElement | undefined => {
  const name = element.getAttribute(nameAttr);
  if (name === null) return;

  const componentName = toPascalCase(name);
  const node = icons[componentName];
  if (!node) {
    console.warn(\`Icon "\${name}" was not found in the provided icons object.\`);
    return;
  }

  const elementAttrs: SVGAttributes = {};
  for (const attr of element.attributes) {
    elementAttrs[attr.name] = attr.value;
  }

  const classNames = [
    "heroicon",
    \`heroicon-\${name}\`,
    typeof elementAttrs.class === "string" ? elementAttrs.class : "",
    typeof attrs.class === "string" ? attrs.class : "",
  ]
    .filter(Boolean)
    .join(" ");

  const svg = createElement(node, {
    ...defaultAttributes,
    "data-heroicon": name,
    ...attrs,
    ...elementAttrs,
    class: classNames,
  });

  element.parentNode?.replaceChild(svg, element);
  return svg;
};
`
  );

  writeFileSync(
    path.join(SRC_DIR, "animate.ts"),
    `import { animate } from "motion";
import { attachTrigger } from "./icon-trigger";
import type { IconTrigger } from "./icon-trigger";
import { animations } from "./icons";
import { toPascalCase } from "./replace-element";
import type { IconAnimation } from "./types";

const neutralValue = (prop: string): number =>
  prop === "scale" || prop === "opacity" || prop === "pathLength" ? 1 : 0;

/**
 * Animates a single icon element using Motion's DOM \`animate()\`.
 */
export const animateIcon = (element: Element, name: string) => {
  const animation: IconAnimation | undefined = animations[toPascalCase(name)];
  if (!animation) return;
  return animate(
    element,
    { [animation.prop]: animation.keyframes } as Record<string, unknown>,
    { duration: animation.duration },
  );
};

/** Returns the icon to its resting state. */
export const revertIcon = (element: Element, name: string) => {
  const animation: IconAnimation | undefined = animations[toPascalCase(name)];
  if (!animation) return;
  return animate(
    element,
    { [animation.prop]: neutralValue(animation.prop) } as Record<string, unknown>,
    { duration: 0.2 },
  );
};

/**
 * Attaches the animations of every \`[data-heroicon]\` element under \`root\`.
 * Each plays on its \`data-trigger\` (hover without one), on the closest
 * \`[data-heroicon-trigger]\` around it or on itself.
 */
export const attachAnimations = (root: Element | Document = document): void => {
  root.querySelectorAll<HTMLElement | SVGElement>("[data-heroicon]").forEach((element) => {
    const name = element.dataset.heroicon;
    if (!name) return;
    attachTrigger(
      element,
      (element.dataset.trigger as IconTrigger | undefined) ?? "hover",
      {
        start: () => animateIcon(element, name),
        stop: () => revertIcon(element, name),
      },
      () => "state" in element.dataset
    );
  });
};
`
  );

  writeFileSync(
    path.join(SRC_DIR, "create-icons.ts"),
    `import { attachAnimations } from "./animate";
import { replaceElement } from "./replace-element";
import type { IconNode, SVGAttributes } from "./types";

export interface CreateIconsOptions {
  icons: Record<string, IconNode>;
  nameAttr?: string;
  attrs?: SVGAttributes;
  root?: Element | Document;
  /** "motion" (default) attaches JS hover animations; "css" relies on the shipped CSS file. */
  mode?: "css" | "motion";
}

/**
 * Replaces all elements with a matching nameAttr with the defined icons and
 * (by default) attaches their hover animations via Motion.
 */
export const createIcons = ({
  icons,
  nameAttr = "data-heroicon",
  attrs = {},
  root = document,
  mode = "motion",
}: CreateIconsOptions): void => {
  if (!Object.keys(icons).length) {
    throw new Error(
      "Please provide an icons object.\\nImport it like: \\n  import { createIcons, icons } from '@heroicons-animated/core';\\n  createIcons({ icons });",
    );
  }

  root.querySelectorAll(\`[\${nameAttr}]\`).forEach((element) => {
    replaceElement(element, { nameAttr, icons, attrs });
  });

  if (mode === "motion") attachAnimations(root);
};
`
  );

  writeFileSync(
    path.join(SRC_DIR, "index.ts"),
    `export { createElement } from "./create-element";
export { createIcons } from "./create-icons";
export { replaceElement, toPascalCase } from "./replace-element";
export { attachAnimations, animateIcon, revertIcon } from "./animate";
export { attachTrigger } from "./icon-trigger";
export type { IconTrigger } from "./icon-trigger";
export type { IconState } from "./icon-state";
export { setIconState } from "./set-icon-state";
export * from "./icons";
export type {
  IconAnimation,
  IconNode,
  IconProps,
  SVGAttributes,
} from "./types";
`
  );

  writeFileSync(
    path.join(PKG_DIR, "tsconfig.json"),
    `${JSON.stringify(
      {
        compilerOptions: {
          target: "ES2020",
          lib: ["ES2020", "DOM", "DOM.Iterable"],
          skipLibCheck: true,
          esModuleInterop: true,
          module: "ESNext",
          moduleResolution: "bundler",
          resolveJsonModule: true,
          isolatedModules: true,
          noEmit: true,
          strict: true,
        },
        include: ["src"],
        exclude: ["node_modules"],
      },
      null,
      2
    )}\n`
  );

  writeFileSync(
    path.join(PKG_DIR, "vite.config.ts"),
    `import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

const srcDir = path.resolve(import.meta.dirname, "src");
const iconsDir = path.resolve(srcDir, "icons");

const iconFiles = fs
  .readdirSync(iconsDir)
  .filter((file) => file.endsWith(".ts") && file !== "index.ts");

const entryPoints: Record<string, string> = {
  index: path.resolve(srcDir, "index.ts"),
  ...Object.fromEntries(
    iconFiles.map((file) => [file.replace(".ts", ""), path.resolve(iconsDir, file)]),
  ),
};

export default defineConfig({
  plugins: [dts({ include: [srcDir], insertTypesEntry: true })],
  publicDir: "public",
  build: {
    lib: {
      entry: entryPoints,
      formats: ["es"],
      fileName: (_format, entryName) => \`\${entryName}.js\`,
    },
    rollupOptions: {
      external: ["motion"],
      output: {
        preserveModules: true,
        preserveModulesRoot: srcDir,
        entryFileNames: (chunkInfo) =>
          chunkInfo.name === "index" ? "index.js" : \`icons/\${chunkInfo.name}.js\`,
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
  },
});
`
  );

  writeManifest(PKG_DIR, {
    name: "@heroicons-animated/core",
    version: "0.1.0",
    description:
      "Framework-agnostic animated Heroicons runtime for web and vanilla JavaScript.",
    author: "Aniket-508",
    license: "MIT",
    homepage: "https://www.heroicons-animated.com",
    repository: {
      type: "git",
      url: "git+https://github.com/Aniket-508/heroicons-animated.git",
      directory: "packages/core",
    },
    bugs: {
      url: "https://github.com/Aniket-508/heroicons-animated/issues",
    },
    keywords: ["heroicons", "vanilla", "icons", "animated", "motion"],
    sideEffects: false,
    type: "module",
    main: "./dist/index.js",
    module: "./dist/index.js",
    types: "./dist/index.d.ts",
    exports: {
      ".": {
        types: "./dist/index.d.ts",
        import: "./dist/index.js",
        default: "./dist/index.js",
      },
      "./heroicons-animated.css": "./dist/heroicons-animated.css",
      "./*": {
        types: "./dist/icons/*.d.ts",
        import: "./dist/icons/*.js",
        default: "./dist/icons/*.js",
      },
    },
    files: ["dist", "README.md", "LICENSE"],
    scripts: {
      build: "vite build",
      dev: "vite build --watch",
      "type-check": "tsc --noEmit",
      prepack: "cp ../../LICENSE . 2>/dev/null || true",
      postpack: "rm -f LICENSE 2>/dev/null || true",
    },
    peerDependencies: {
      motion: "^11.0.0 || ^12.0.0",
    },
    devDependencies: {
      motion: "^12.0.0",
      typescript: "^5.9.3",
      vite: "^6.0.0",
      "vite-plugin-dts": "^4.0.0",
    },
  });

  writeFileSync(
    path.join(PKG_DIR, "README.md"),
    `# @heroicons-animated/core

Framework-agnostic animated [Heroicons](https://heroicons.com) for web and vanilla
JavaScript — the \`lucide\` equivalent of \`heroicons-animated\`. Powered by Motion's
DOM \`animate()\`.

## Installation

\`\`\`bash
# motion mode (JS)
pnpm add @heroicons-animated/core motion
\`\`\`

## Usage

### Replace placeholders with \`createIcons\`

\`\`\`html
<!-- anywhere in your markup -->
<i data-heroicon="beaker"></i>
\`\`\`

\`\`\`js
import { createIcons, icons } from "@heroicons-animated/core";

// motion mode (default) — animates on hover via Motion
createIcons({ icons });

// or CSS mode — no JS animation, just import the stylesheet
createIcons({ icons, mode: "css" });
\`\`\`

For CSS mode, also import the shipped stylesheet:

\`\`\`js
import "@heroicons-animated/core/heroicons-animated.css";
\`\`\`

\`createIcons\` replaces every \`[data-heroicon]\` element with the matching SVG and
attaches its hover animation.

### Create a single element

\`\`\`js
import { createElement, Beaker } from "@heroicons-animated/core";

const svg = createElement(Beaker, { class: "size-6", stroke: "orange" });
document.body.appendChild(svg);
\`\`\`

### Control animations imperatively

\`\`\`js
import { createElement, animateIcon, revertIcon, Beaker } from "@heroicons-animated/core";

const svg = createElement(Beaker);
document.body.appendChild(svg);

svg.addEventListener("click", () => {
  animateIcon(svg, "beaker");
  setTimeout(() => revertIcon(svg, "beaker"), 1000);
});
\`\`\`

## API

- \`createElement(node, attrs?)\` — build an SVG from an icon node.
- \`createIcons({ icons, nameAttr?, attrs?, root?, mode? })\` — replace placeholders (\`mode: "css" | "motion"\`).
- \`attachAnimations(root?)\` — wire hover animations on \`[data-heroicon]\` elements.
- \`animateIcon(element, name)\` / \`revertIcon(element, name)\` — imperative control.
- \`icons\` — all icon nodes, keyed by PascalCase name.
- \`animations\` — all animation specs, keyed by PascalCase name.

## License

MIT
`
  );

  console.log(`Generated core package: ${icons.length} icons`);
};

main();
