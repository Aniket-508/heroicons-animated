/**
 * Extracts icon geometry + a normalized animation spec from the React icons
 * (the source of truth for drawing and motion), merges each icon's catalog
 * metadata (set, category, keywords), and writes a single JSON data module
 * that the per-target generators consume.
 *
 * Output: scripts/.generated/icon-data.json
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import { ICONS as CATALOG } from "../packages/catalog/src/index";
import type { CatalogIcon } from "../packages/catalog/src/index";

const ICONS_DIR = path.join(process.cwd(), "packages/react/src/icons");
const OUT_DIR = path.join(process.cwd(), "scripts/.generated");
const OUT_FILE = path.join(OUT_DIR, "icon-data.json");

type Attrs = Record<string, string>;
type Node = [tag: string, attrs: Attrs];

interface IconData {
  /** kebab-case, e.g. "academic-cap" */
  name: string;
  /** PascalCase, e.g. "AcademicCap" */
  pascal: string;
  /** PascalCase + Icon, e.g. "AcademicCapIcon" */
  component: string;
  set: CatalogIcon["set"];
  category: CatalogIcon["category"];
  keywords: readonly string[];
  /** cleaned inner SVG markup */
  children: string;
  /** parsed SVG child nodes */
  node: Node[];
  animation: SimpleAnimation;
}

interface SimpleAnimation {
  /** dominant animated property */
  prop: string;
  keyframes: number[];
  duration: number;
}

const kebabToPascal = (kebab: string): string =>
  kebab
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");

/** Convert camelCase SVG attribute names (strokeLinecap) to kebab-case. */
const toKebabAttr = (name: string): string =>
  name
    .replaceAll(/(?<lower>[a-z0-9])(?<upper>[A-Z])/gu, "$<lower>-$<upper>")
    .toLowerCase();

/**
 * Parse cleaned SVG child markup into a node array:
 *   [tag, attrs][]
 * Handles self-closing tags (path, circle, rect, line, ellipse, polygon,
 * polyline) and quoted attributes.
 */
const parseNodes = (markup: string): Node[] => {
  const nodes: Node[] = [];
  const tagRe =
    /<(?<tag>[a-zA-Z][\w-]*)(?<attrs>(?:"[^"]*"|'[^']*'|[^"'>])*?)\s*\/?>/gu;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(markup)) !== null) {
    const { tag, attrs: attrsStr = "" } = m.groups as Record<string, string>;
    if (tag === "g" || tag === "defs" || tag === "clipPath") continue;
    const attrs: Attrs = {};
    const attrRe =
      /(?<attr>[a-zA-Z_:][\w:.-]*)\s*=\s*(?:"(?<dq>[^"]*)"|'(?<sq>[^']*)')/gu;
    let am: RegExpExecArray | null;
    while ((am = attrRe.exec(attrsStr)) !== null) {
      const { attr, dq, sq } = am.groups as Record<string, string | undefined>;
      const name = attr === "clipPath" ? null : toKebabAttr(attr as string);
      if (!name) continue;
      attrs[name] = dq ?? sq ?? "";
    }
    nodes.push([tag, attrs]);
  }
  return nodes;
};

/**
 * Find the matching closing brace for the brace at `openIndex`, honoring
 * strings and nested braces. Returns the index of the matching close brace.
 */
const matchBrace = (src: string, openIndex: number): number => {
  let depth = 0;
  let inString: string | null = null;
  for (let i = openIndex; i < src.length; i += 1) {
    const ch = src[i];
    const prev = src[i - 1];
    if (inString) {
      if (ch === inString && prev !== "\\") inString = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inString = ch;
      continue;
    }
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
};

/** Strip JSX expression attributes (`name={...}`) including nested braces/template literals. */
const stripJsxExpressions = (s: string): string => {
  let out = "";
  let i = 0;
  while (i < s.length) {
    const idx = s.indexOf("={", i);
    if (idx === -1) {
      out += s.slice(i);
      break;
    }
    // Walk back over the attribute name to remove it too.
    let start = idx;
    while (start > i && /[A-Za-z0-9_:.-]/u.test(s[start - 1])) start -= 1;
    const close = matchBrace(s, idx + 1);
    if (close === -1) {
      out += s.slice(i);
      break;
    }
    out += s.slice(i, start);
    i = close + 1;
  }
  return out;
};

/** Extract the inner SVG markup (children) and clean motion-specific props. */
const extractChildren = (content: string): string => {
  const svgStart = content.search(/<(?:motion\.)?svg[\s>]/u);
  if (svgStart === -1) return "";

  const openTagEnd = content.indexOf(">", svgStart);
  const closeTag = content.indexOf("</svg>", openTagEnd);
  const closeMotionTag = content.indexOf("</motion.svg>", openTagEnd);

  let end: number;
  if (closeTag === -1) end = closeMotionTag;
  else if (closeMotionTag === -1) end = closeTag;
  else end = Math.min(closeTag, closeMotionTag);
  if (end === -1) return "";

  let inner = content.slice(openTagEnd + 1, end);

  // motion.* tags -> plain tags
  inner = inner.replaceAll("<motion.", "<").replaceAll("</motion.", "</");

  // strip all JSX expression attributes (animate={...}, variants={...},
  // style={{...}}, custom={...}, id={clipId}, clipPath={`url(#...)`}, key={...})
  inner = stripJsxExpressions(inner);

  // strip string-literal motion props
  inner = inner.replaceAll(/\s+initial="[^"]*"/gu, "");

  // remove <defs>...</defs> blocks (clip-path fill reveals) entirely
  inner = inner.replaceAll(/<\s*defs\s*>[\s\S]*?<\s*\/\s*defs\s*>/gu, "");

  // flatten animation-only <g> wrappers (they carry no attributes)
  inner = inner
    .replaceAll(/<\s*g\s*>/gu, "")
    .replaceAll(/<\s*\/\s*g\s*>/gu, "");

  // collapse blank lines
  inner = inner
    .replaceAll(/[ \t]+\n/gu, "\n")
    .replaceAll(/\n{3,}/gu, "\n\n")
    .trim();

  return inner;
};

/** Find all `const NAME: Variants = ...` declarations and return name->raw object text. */
const extractVariants = (content: string): Map<string, string> => {
  const variants = new Map<string, string>();
  const re = /const\s+(?<name>\w+)\s*:\s*Variants\s*=\s*/gu;
  let m: RegExpExecArray | null;
  while ((m = re.exec(content)) !== null) {
    const { name } = m.groups as Record<string, string>;
    const eqEnd = re.lastIndex;
    const open = content.indexOf("{", eqEnd);
    if (open === -1) continue;
    const close = matchBrace(content, open);
    if (close === -1) continue;
    variants.set(name, content.slice(open, close + 1));
    re.lastIndex = close + 1;
  }
  return variants;
};

/** Extract a numeric array literal like `[0, 6, -6, 0]`, normalizing percentages and strings. */
const parseArrayLiteral = (text: string): number[] | null => {
  const m = text.match(/\[(?<items>[^\]]*)\]/su);
  if (!m) return null;
  const values: number[] = [];
  for (const raw of (m.groups as Record<string, string>).items.split(",")) {
    let s = raw.trim();
    if (s.length === 0) continue;
    if (
      (s.startsWith('"') && s.endsWith('"')) ||
      (s.startsWith("'") && s.endsWith("'"))
    ) {
      s = s.slice(1, -1);
    }
    const pct = s.match(/^(?<percent>-?[\d.]+)%$/u);
    if (pct) {
      values.push(
        Math.round(
          (Number((pct.groups as Record<string, string>).percent) / 100) *
            24 *
            100
        ) / 100
      );
      continue;
    }
    const num = Number(s);
    // e.g. `direction * -6`
    if (!Number.isFinite(num)) return null;
    values.push(num);
  }
  return values.length > 0 ? values : null;
};

/**
 * Derive a simple, portable animation from the variants: find the first
 * animatable property in the `animate` object and its keyframes + duration.
 */
const deriveSimpleAnimation = (content: string): SimpleAnimation => {
  const fallback: SimpleAnimation = {
    prop: "scale",
    keyframes: [1, 1.06, 1],
    duration: 0.4,
  };

  const variants = extractVariants(content);
  if (variants.size === 0) return fallback;

  const priority = [
    "rotate",
    "scale",
    "x",
    "y",
    "translateX",
    "translateY",
    "opacity",
    "pathLength",
  ];

  // Gather candidate animate objects across all variant declarations.
  const animateBlocks: string[] = [];
  for (const raw of variants.values()) {
    const animateMatch = /animate\s*:\s*/u.exec(raw);
    if (!animateMatch) continue;
    const start = animateMatch.index + animateMatch[0].length;
    const after = raw.slice(start);
    const trimmed = after.trimStart();
    if (trimmed.startsWith("(")) {
      // factory: (i) => ({ ... })  -> extract the object literal inside
      const arrow = trimmed.indexOf("=>");
      if (arrow === -1) continue;
      const objOpen = trimmed.indexOf("{", arrow);
      if (objOpen === -1) continue;
      const objClose = matchBrace(trimmed, objOpen);
      if (objClose === -1) continue;
      animateBlocks.push(trimmed.slice(objOpen + 1, objClose));
    } else if (trimmed.startsWith("{")) {
      const close = matchBrace(
        raw,
        start + (raw.slice(start).length - after.length)
      );
      if (close !== -1) {
        animateBlocks.push(
          raw.slice(start + after.length - trimmed.length + 1, close)
        );
      }
    }
  }

  let duration = 0.4;
  for (const block of animateBlocks) {
    const durMatch = block.match(/duration\s*:\s*(?<seconds>[0-9.]+)/u);
    if (durMatch) {
      duration = Number((durMatch.groups as Record<string, string>).seconds);
    }
  }

  for (const prop of priority) {
    for (const block of animateBlocks) {
      const propRe = new RegExp(
        `\\b${prop}\\s*:\\s*(\\[[^\\]]*\\]|[0-9.]+)`,
        "u"
      );
      const pm = block.match(propRe);
      if (!pm) continue;
      const arr = parseArrayLiteral(pm[1]);
      if (!arr) continue;
      return { prop, keyframes: arr, duration };
    }
  }

  return fallback;
};

const main = () => {
  const files = readdirSync(ICONS_DIR)
    .filter((f) => f.endsWith(".tsx") && f !== "index.ts")
    .toSorted();
  const names = new Set(files.map((file) => file.replace(".tsx", "")));
  const catalogByName = new Map(CATALOG.map((icon) => [icon.name, icon]));

  // Every animated icon needs a catalog entry, and every core entry an icon.
  const uncataloged = [...names].filter((name) => !catalogByName.has(name));
  const missing = CATALOG.filter(
    (icon) => icon.set === "core" && !names.has(icon.name)
  ).map((icon) => icon.name);
  if (uncataloged.length > 0 || missing.length > 0) {
    throw new Error(
      [
        uncataloged.length > 0 &&
          `No catalog entry in packages/catalog/src/core-icons.ts for: ${uncataloged.join(", ")}`,
        missing.length > 0 &&
          `Catalog lists icons with no file in packages/react/src/icons: ${missing.join(", ")}`,
      ]
        .filter(Boolean)
        .join("\n")
    );
  }

  const icons: IconData[] = [];

  for (const file of files) {
    const name = file.replace(".tsx", "");
    const content = readFileSync(path.join(ICONS_DIR, file), "utf-8");
    const pascal = kebabToPascal(name);
    const { set, category, keywords } = catalogByName.get(name) as CatalogIcon;

    icons.push({
      name,
      pascal,
      component: `${pascal}Icon`,
      set,
      category,
      keywords,
      children: extractChildren(content),
      node: parseNodes(extractChildren(content)),
      animation: deriveSimpleAnimation(content),
    });
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, JSON.stringify(icons, null, 2));
  console.log(`Extracted ${icons.length} icons -> ${OUT_FILE}`);
};

main();
