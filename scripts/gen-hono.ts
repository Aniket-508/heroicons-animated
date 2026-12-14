/**
 * Generates the @heroicons-animated/hono package: Hono JSX server components
 * (the `@lucide/hono` equivalent) that render animated Heroicons. Animation
 * runs on the client via a small Motion-powered helper.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { cssStylesheet, loadIcons } from "./lib/gen";
import type { Node } from "./lib/gen";

const PKG_DIR = path.join(process.cwd(), "packages/hono");
const SRC_DIR = path.join(PKG_DIR, "src");
const ICONS_DIR = path.join(SRC_DIR, "icons");
const PUBLIC_DIR = path.join(PKG_DIR, "public");

const attrsToTs = (attrs: Node[1]): string => {
  const entries = Object.entries(attrs);
  if (entries.length === 0) return "{}";
  return `{ ${entries.map(([k, v]) => `"${k}": ${JSON.stringify(v)}`).join(", ")} }`;
};

const nodeToTs = (nodes: Node[]): string =>
  `[\n${nodes.map(([tag, attrs]) => `    ["${tag}", ${attrsToTs(attrs)}],`).join("\n")}\n  ]`;

const main = () => {
  const icons = loadIcons();

  rmSync(PKG_DIR, { recursive: true, force: true });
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
      `import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "${icon.name}",
  node: ${nodeToTs(icon.node)},
  animation: ${JSON.stringify(icon.animation)},
};

/**
 * @name ${icon.pascal}
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ${icon.pascal} = createHeroicon(__iconData);

export default ${icon.pascal};
`
    );
  }

  const barrel = icons
    .map((i) => `export { default as ${i.pascal} } from "./icons/${i.name}";`)
    .join("\n");

  writeFileSync(
    path.join(SRC_DIR, "index.ts"),
    `export { default as createHeroicon } from "./create-heroicon";
export { default as Icon } from "./icon";
export * from "./types";
export * from "./animate";

${barrel}
`
  );

  writeFileSync(
    path.join(SRC_DIR, "types.ts"),
    `import type { DOMAttributes, FC, PropsWithChildren } from "hono/jsx";

export type HeroiconNode = [tag: string, attrs: Record<string, string>][];

export interface HeroiconAnimation {
  prop: string;
  keyframes: (number | string)[];
  duration: number;
}

export interface HeroiconData {
  name: string;
  node: HeroiconNode;
  animation: HeroiconAnimation;
}

export interface HeroiconProps
  extends PropsWithChildren<Partial<Omit<DOMAttributes, "size">>> {
  color?: string;
  size?: string | number;
  width?: string | number;
  height?: string | number;
  strokeWidth?: string | number;
  class?: string | Promise<string>;
  className?: string | Promise<string>;
}

export type Heroicon = FC<HeroiconProps>;
`
  );

  writeFileSync(
    path.join(SRC_DIR, "utils.ts"),
    `export const mergeClassNames = (
  ...classes: (string | Promise<string> | undefined)[]
): string => classes.filter((c): c is string => typeof c === "string").join(" ");
`
  );

  writeFileSync(
    path.join(SRC_DIR, "icon.tsx"),
    `import type { HeroiconData, HeroiconProps } from "./types";
import { mergeClassNames } from "./utils";

type IconComponentProps = HeroiconProps & { icon: HeroiconData };

/**
 * Renders an animated Heroicon SVG. The icon name and its animation spec are
 * emitted as data attributes so the client-side Motion helper can animate it.
 */
const Icon = ({
  icon,
  color = "currentColor",
  size = 24,
  strokeWidth = 1.5,
  width,
  height,
  class: classes = "",
  className = "",
  children,
  ...rest
}: IconComponentProps) => {
  const w = width ?? size;
  const h = height ?? size;
  const classNames = mergeClassNames("heroicon", \`heroicon-\${icon.name}\`, classes, className);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={w}
      height={h}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      stroke-width={strokeWidth}
      stroke-linecap="round"
      stroke-linejoin="round"
      data-heroicon={icon.name}
      data-heroicon-animation={JSON.stringify(icon.animation)}
      class={classNames || undefined}
      {...rest}
    >
      {icon.node.map(([Tag, attrs], index) => (
        <Tag key={index} {...attrs} />
      ))}
      {children}
    </svg>
  );
};

export default Icon;
`
  );

  writeFileSync(
    path.join(SRC_DIR, "create-heroicon.tsx"),
    `import Icon from "./icon";
import { mergeClassNames } from "./utils";
import type { Heroicon, HeroiconData, HeroiconProps } from "./types";

const toPascalCase = (name: string): string =>
  name
    .split("-")
    .map((part) => (part.length ? part[0].toUpperCase() + part.slice(1) : part))
    .join("");

/**
 * Creates a Heroicon component from icon data.
 */
const createHeroicon = (icon: HeroiconData): Heroicon => {
  const Component: Heroicon = ({
    class: classes = "",
    className = "",
    children,
    ...props
  }: HeroiconProps) => (
    <Icon {...props} icon={icon} class={mergeClassNames(classes, className)}>
      {children}
    </Icon>
  );

  if (icon.name) {
    Component.displayName = toPascalCase(icon.name);
  }

  return Component;
};

export default createHeroicon;
`
  );

  writeFileSync(
    path.join(SRC_DIR, "animate.ts"),
    `import { animate } from "motion";
import type { HeroiconAnimation } from "./types";

const neutralValue = (prop: string): number =>
  prop === "scale" || prop === "opacity" || prop === "pathLength" ? 1 : 0;

const hasDataset = (element: Element): element is HTMLElement | SVGElement =>
  "dataset" in element;

const getAnimation = (element: Element): HeroiconAnimation | null => {
  const raw = hasDataset(element) ? element.dataset.heroiconAnimation : undefined;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as HeroiconAnimation;
  } catch {
    return null;
  }
};

/**
 * Animates a server-rendered heroicon using Motion's DOM \`animate()\`.
 * The icon component embeds its animation spec as \`data-heroicon-animation\`.
 */
export const animateIcon = (element: Element) => {
  const animation = getAnimation(element);
  if (!animation) return;
  return animate(
    element,
    { [animation.prop]: animation.keyframes } as Record<string, unknown>,
    { duration: animation.duration },
  );
};

/** Returns a heroicon to its resting state. */
export const revertIcon = (element: Element) => {
  const animation = getAnimation(element);
  if (!animation) return;
  return animate(
    element,
    { [animation.prop]: neutralValue(animation.prop) } as Record<string, unknown>,
    { duration: 0.2 },
  );
};

/**
 * Attaches hover animations to every \`[data-heroicon]\` element under \`root\`.
 * Call this once on the client after hydration.
 */
export const attachAnimations = (root: Element | Document = document): void => {
  root.querySelectorAll("[data-heroicon]").forEach((element) => {
    element.addEventListener("mouseenter", () => animateIcon(element));
    element.addEventListener("mouseleave", () => revertIcon(element));
  });
};
`
  );

  writeFileSync(
    path.join(PKG_DIR, "tsconfig.json"),
    `${JSON.stringify(
      {
        compilerOptions: {
          strict: true,
          noEmit: true,
          noFallthroughCasesInSwitch: true,
          moduleResolution: "bundler",
          module: "ESNext",
          target: "ESNext",
          esModuleInterop: true,
          isolatedModules: true,
          lib: ["esnext", "dom"],
          skipLibCheck: true,
          resolveJsonModule: true,
          allowSyntheticDefaultImports: true,
          jsx: "react-jsx",
          jsxImportSource: "hono/jsx",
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
  .filter((file) => file.endsWith(".ts"));

const entryPoints: Record<string, string> = {
  index: path.resolve(srcDir, "index.ts"),
  ...Object.fromEntries(
    iconFiles.map((file) => [file.replace(".ts", ""), path.resolve(iconsDir, file)]),
  ),
};

export default defineConfig({
  esbuild: { jsx: "automatic", jsxImportSource: "hono/jsx" },
  plugins: [dts({ include: [srcDir], insertTypesEntry: true })],
  publicDir: "public",
  build: {
    lib: {
      entry: entryPoints,
      formats: ["es"],
      fileName: (_format, entryName) => \`\${entryName}.js\`,
    },
    rollupOptions: {
      external: ["hono/jsx", "hono/jsx/jsx-runtime", "motion"],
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

  writeFileSync(
    path.join(PKG_DIR, "package.json"),
    `${JSON.stringify(
      {
        name: "@heroicons-animated/hono",
        version: "0.1.0",
        description:
          "Animated Heroicons for Hono applications (server-rendered JSX).",
        author: "Aniket-508",
        license: "MIT",
        homepage: "https://www.heroicons-animated.com",
        repository: {
          type: "git",
          url: "git+https://github.com/heroicons-animated/heroicons-animated.git",
          directory: "packages/hono",
        },
        bugs: {
          url: "https://github.com/heroicons-animated/heroicons-animated/issues",
        },
        keywords: ["heroicons", "hono", "jsx", "icons", "animated", "motion"],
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
          hono: "^4.0.0",
          motion: "^11.0.0 || ^12.0.0",
        },
        peerDependenciesMeta: {
          motion: { optional: true },
        },
        devDependencies: {
          hono: "^4.0.0",
          motion: "^12.0.0",
          typescript: "^5.9.3",
          vite: "^6.0.0",
          "vite-plugin-dts": "^4.0.0",
        },
      },
      null,
      2
    )}\n`
  );

  writeFileSync(
    path.join(PKG_DIR, "README.md"),
    `# @heroicons-animated/hono

Animated [Heroicons](https://heroicons.com) for [Hono](https://hono.dev)
applications — the \`@lucide/hono\` equivalent of \`heroicons-animated\`. Icons are
server-rendered JSX; the hover animation runs on the client via a tiny
Motion-powered helper.

## Installation

\`\`\`bash
pnpm add @heroicons-animated/hono motion
\`\`\`

## Usage

\`\`\`tsx
import { Hono } from "hono";
import { Beaker } from "@heroicons-animated/hono";

const app = new Hono();

app.get("/", (c) =>
  c.html(
    <Beaker size={32} color="orange" strokeWidth={2} />,
  ),
);

export default app;
\`\`\`

## Animating on the client

Two options:

### CSS (no JavaScript)

Icons already carry \`heroicon heroicon-<name>\` classes. Just import the stylesheet
once and hover animates via CSS:

\`\`\`ts
import "@heroicons-animated/hono/heroicons-animated.css";
\`\`\`

### Motion (JavaScript)

Icons render with a \`data-heroicon\` attribute and an embedded animation spec.
On the client (after hydration), call \`attachAnimations()\` to wire up the hover
animation using Motion:

\`\`\`ts
import { attachAnimations } from "@heroicons-animated/hono";

attachAnimations();
\`\`\`

You can also trigger a single icon imperatively:

\`\`\`ts
import { animateIcon, revertIcon } from "@heroicons-animated/hono";

const el = document.querySelector("[data-heroicon]");
animateIcon(el);
setTimeout(() => revertIcon(el), 1000);
\`\`\`

## API

- \`createHeroicon(iconData)\` — create a custom icon component.
- \`Icon\` — low-level icon renderer.
- \`attachAnimations(root?)\`, \`animateIcon(el)\`, \`revertIcon(el)\` — client helpers.

## License

MIT
`
  );

  console.log(`Generated hono package: ${icons.length} icons`);
};

main();
