/**
 * Reduces each icon spec (`icons/<name>.json`) to the flat geometry and the
 * single simple animation the per-target generators (gen-*.ts) consume,
 * merges each icon's catalog metadata (set, category, keywords), and writes
 * one JSON data module.
 *
 * Output: scripts/.generated/icon-data.json
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { runInNewContext } from "node:vm";

import { ICONS as CATALOG } from "../packages/catalog/src/index";
import type { CatalogIcon } from "../packages/catalog/src/index";
import { initialValues } from "../packages/shared/src/initial";
import type {
  IconSpec,
  MotionTarget,
  MotionValue,
  SpecNode,
} from "../packages/shared/src/spec";
import type { IconData, Node, SimpleAnimation } from "./lib/gen";

const SPECS_DIR = path.join(process.cwd(), "icons");
const OUT_DIR = path.join(process.cwd(), "scripts/.generated");
const OUT_FILE = path.join(OUT_DIR, "icon-data.json");

const kebabToPascal = (kebab: string): string =>
  kebab
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");

/** Subtrees left out: clip paths only reveal what the flat drawing shows. */
const DROPPED: Record<string, true> = {
  clipPath: true,
  defs: true,
  mask: true,
};

/**
 * The drawing as a flat list of shapes, without the ids and references that
 * only the animated drawing needs (`id`, `clip-path="url(#:id0:)"`).
 */
const flatten = (nodes: SpecNode[] = []): Node[] =>
  nodes.flatMap((node): Node[] => {
    if (DROPPED[node.tag]) {
      return [];
    }
    // Groups only carry animation: their shapes are kept, flattened.
    if (node.tag === "g") {
      return flatten(node.children);
    }
    // Shown only while the icon plays, which a still drawing never does: the
    // truck's speed lines, the camera's recording dot.
    if (initialValues({ node })?.opacity === 0) {
      return [];
    }
    const attrs = Object.fromEntries(
      Object.entries(node.attrs).filter(
        ([name, value]) => name !== "id" && !value.includes(":id")
      )
    );
    return [[node.tag, attrs]];
  });

const PRIORITY = [
  "rotate",
  "scale",
  "x",
  "y",
  "translateX",
  "translateY",
  "opacity",
  "pathLength",
];

const FALLBACK: SimpleAnimation = {
  prop: "scale",
  keyframes: [1, 1.06, 1],
  duration: 0.4,
};

/** The first `duration` in a target, its own or a per-value transition's. */
const durationIn = (value: MotionValue): number | undefined => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return undefined;
  }
  for (const [key, item] of Object.entries(value)) {
    const found = key === "duration" ? item : durationIn(item);
    if (typeof found === "number") {
      return found;
    }
  }
  return undefined;
};

/** A keyframe list in viewBox units (a percentage is of the 24-unit box). */
const keyframesOf = (value: MotionValue | undefined): number[] | undefined => {
  if (!Array.isArray(value) || value.length === 0) {
    return undefined;
  }
  const keyframes: number[] = [];
  for (const item of value) {
    if (typeof item === "number") {
      keyframes.push(item);
    } else if (typeof item === "string" && /^-?[\d.]+%$/u.test(item)) {
      keyframes.push(
        Math.round((Number(item.slice(0, -1)) / 100) * 24 * 100) / 100
      );
    } else {
      return undefined;
    }
  }
  return keyframes;
};

/**
 * One portable animation for the whole icon: the first keyframed value of
 * the highest priority among the nodes' `animate` variants, with the last
 * duration they name.
 */
const simpleAnimation = (spec: IconSpec): SimpleAnimation => {
  const targets: MotionTarget[] = [];
  const seen = new Set<string>();
  const walk = (node: SpecNode) => {
    const { animate: target } = node.motion?.variants ?? {};
    const key = JSON.stringify(target);
    if (target && !seen.has(key)) {
      seen.add(key);
      targets.push(target);
    }
    for (const child of node.children ?? []) {
      walk(child);
    }
  };
  walk(spec.svg);

  let { duration } = FALLBACK;
  for (const target of targets) {
    duration = durationIn(target) ?? duration;
  }
  for (const prop of PRIORITY) {
    for (const target of targets) {
      const keyframes = keyframesOf(target[prop]);
      if (keyframes) {
        return { prop, keyframes, duration };
      }
    }
  }
  return FALLBACK;
};

const main = () => {
  const names = readdirSync(SPECS_DIR)
    .filter((file) => file.endsWith(".json"))
    // By file name, as the packages' indexes always have been.
    .toSorted()
    .map((file) => file.replace(/\.json$/u, ""));
  const catalogByName = new Map(CATALOG.map((icon) => [icon.name, icon]));

  // Every animated icon needs a catalog entry, and every core entry an icon.
  const uncataloged = names.filter((name) => !catalogByName.has(name));
  const missing = CATALOG.filter(
    (icon) => icon.set === "core" && !names.includes(icon.name)
  ).map((icon) => icon.name);
  if (uncataloged.length > 0 || missing.length > 0) {
    throw new Error(
      [
        uncataloged.length > 0 &&
          `No catalog entry in packages/catalog/src/core-icons.ts for: ${uncataloged.join(", ")}`,
        missing.length > 0 &&
          `Catalog lists icons with no spec in icons/: ${missing.join(", ")}`,
      ]
        .filter(Boolean)
        .join("\n")
    );
  }

  const icons: IconData[] = names.map((name) => {
    const spec = JSON.parse(
      readFileSync(path.join(SPECS_DIR, `${name}.json`), "utf-8")
    ) as IconSpec;
    const pascal = kebabToPascal(name);
    const { set, category, keywords } = catalogByName.get(name) as CatalogIcon;
    return {
      name,
      pascal,
      component: `${pascal}Icon`,
      set,
      category,
      keywords,
      node: flatten(spec.svg.children),
      animation: simpleAnimation(spec),
    };
  });

  // An empty path means geometry this script failed to read.
  const empty = icons.filter(({ node }) =>
    node.some(([tag, attrs]) => tag === "path" && !attrs.d)
  );
  if (empty.length > 0) {
    throw new Error(
      `Paths without geometry: ${empty.map(({ name }) => name).join(", ")}`
    );
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, JSON.stringify(icons, null, 2));
  console.log(`Extracted ${icons.length} icons -> ${OUT_FILE}`);
};

main();
