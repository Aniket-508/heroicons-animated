/**
 * Shared helpers for the icon package generators.
 */
import {
  existsSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";

import type { CatalogIcon } from "../../packages/catalog/src/index";

export type Attrs = Record<string, string>;
export type Node = [tag: string, attrs: Attrs];

export interface SimpleAnimation {
  prop: string;
  keyframes: number[];
  duration: number;
}

export interface IconData {
  name: string;
  pascal: string;
  component: string;
  set: CatalogIcon["set"];
  category: CatalogIcon["category"];
  keywords: readonly string[];
  node: Node[];
  animation: SimpleAnimation;
}

/**
 * `squares-2x2` → `Squares2X2`: each word capitalized, and a letter after a
 * digit too (`3d` → `3D`), as the React components are named.
 */
export const reactName = (name: string) =>
  name
    .split("-")
    .map((word) =>
      word.replaceAll(/(?:^|(?<=\d))[a-z]/gu, (letter) => letter.toUpperCase())
    )
    .join("");

export const loadIcons = (): IconData[] => {
  const raw = readFileSync(
    path.join(process.cwd(), "scripts/.generated/icon-data.json"),
    "utf-8"
  );
  return JSON.parse(raw) as IconData[];
};

/** What a generator leaves alone when it clears its package. */
const KEPT = new Set(["CHANGELOG.md", "dist", "node_modules", "package.json"]);

/** Removes everything a generator writes into its package. */
export const clearPackage = (dir: string): void => {
  if (!existsSync(dir)) {
    return;
  }
  for (const entry of readdirSync(dir)) {
    if (!KEPT.has(entry)) {
      rmSync(path.join(dir, entry), { force: true, recursive: true });
    }
  }
};

/**
 * Writes a package.json, keeping what releases and dependency updates own once
 * the package exists: its version and dependency ranges.
 */
export const writeManifest = (
  dir: string,
  manifest: Record<string, unknown>
): void => {
  const file = path.join(dir, "package.json");
  const current = existsSync(file)
    ? (JSON.parse(readFileSync(file, "utf-8")) as Record<string, unknown>)
    : {};
  const owned = Object.fromEntries(
    ["version", "dependencies", "devDependencies", "peerDependencies"].flatMap(
      (field) => (field in current ? [[field, current[field]]] : [])
    )
  );
  writeFileSync(
    file,
    `${JSON.stringify({ ...manifest, ...owned }, null, 2)}\n`
  );
};

export const escapeAttr = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const ATTR_ALIAS: Record<string, string> = {
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stroke-width": "strokeWidth",
};

/** Render node attrs to an SVG attribute string. */
export const attrsToString = (attrs: Attrs): string =>
  Object.entries(attrs)
    .map(([k, v]) => `${k}="${escapeAttr(v)}"`)
    .join(" ");

/** Render inner SVG markup from nodes. */
export const svgInner = (nodes: Node[]): string =>
  nodes
    .map(([tag, attrs]) => `    <${tag} ${attrsToString(attrs)} />`)
    .join("\n");

/** Neutral (rest) value for a given animation property. */
export const neutralValue = (prop: string): number | string => {
  switch (prop) {
    case "scale": {
      return 1;
    }
    case "opacity": {
      return 1;
    }
    case "pathLength": {
      return 1;
    }
    default: {
      return 0;
    }
  }
};

/** Map a transform property + value to a CSS `transform` / property string. */
export const cssProp = (prop: string, value: number | string): string => {
  switch (prop) {
    case "rotate": {
      return `rotate(${value}deg)`;
    }
    case "scale": {
      return `scale(${value})`;
    }
    case "x":
    case "translateX": {
      return `translateX(${value}px)`;
    }
    case "y":
    case "translateY": {
      return `translateY(${value}px)`;
    }
    case "opacity": {
      return `opacity(${value})`;
    }
    default: {
      return `scale(${value})`;
    }
  }
};

export const isTransformProp = (prop: string): boolean =>
  prop === "rotate" ||
  prop === "scale" ||
  prop === "x" ||
  prop === "y" ||
  prop === "translateX" ||
  prop === "translateY";

/**
 * What plays an icon's CSS animation: hovering it or a `data-heroicon-trigger`
 * around it, unless `data-trigger` says otherwise, and never in a state.
 */
export const playSelector = (target: string, child = ""): string =>
  [
    `${target}[data-playing]:not([data-state])${child}`,
    `${target}:hover:not([data-trigger], [data-state])${child}`,
    `[data-heroicon-trigger]:is(:hover, :focus-visible) ${target}:not([data-trigger], [data-state])${child}`,
    `${target}[data-trigger="mount"]:not([data-state])${child}`,
  ].join(",\n  ");

/** Build CSS `@keyframes` + trigger rule for a simple animation. */
export const cssKeyframes = (
  anim: SimpleAnimation,
  name: string
): { style: string } => {
  const values = anim.keyframes;
  const n = values.length > 1 ? values.length : 2;
  const steps: string[] = [];

  for (let i = 0; i < n; i += 1) {
    const value =
      values.length === 1 ? values[0] : values[Math.min(i, values.length - 1)];
    const pct = Math.round((i / (n - 1)) * 100);
    const decl = isTransformProp(anim.prop)
      ? `transform: ${cssProp(anim.prop, value)}`
      : `${anim.prop}: ${value}`;
    steps.push(`    ${pct}% { ${decl}; }`);
  }

  const lines: string[] = [
    `  .${name} {`,
    ...(isTransformProp(anim.prop)
      ? ["    transform-box: fill-box;", "    transform-origin: center;"]
      : []),
    "  }",
    `  ${playSelector(`.${name}`)} {`,
    `    animation: ${name} ${anim.duration}s ease-in-out;`,
    "  }",
    `  @keyframes ${name} {`,
    ...steps,
    "  }",
  ];

  return { style: lines.join("\n") };
};

/** Full CSS stylesheet with hover-triggered keyframes for every icon. */
export const cssStylesheet = (icons: IconData[]): string => {
  const blocks = [".heroicon { display: inline-block; }"];
  for (const icon of icons) {
    blocks.push(cssKeyframes(icon.animation, `heroicon-${icon.name}`).style);
  }
  blocks.push(
    '@media (prefers-reduced-motion: reduce) {\n  [class*="heroicon-"] { animation: none !important; }\n}'
  );
  return `${blocks.join("\n\n")}\n`;
};

export const COMMON_SVG_ATTRS = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.5",
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
};

export const svgAttrs = (extra: Attrs = {}): string =>
  attrsToString({ ...COMMON_SVG_ATTRS, ...extra });
