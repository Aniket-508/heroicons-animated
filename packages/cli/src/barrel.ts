import path from "node:path";

import type { Format } from "./project.js";

export type BarrelEntry = { name: string; from: string };

const EXPORT_LINE =
  /^export\s*\{(?<names>[^}]*)\}\s*from\s*["'](?<from>[^"']+)["'];?$/u;
const IDENTIFIER = /^[A-Za-z_$][\w$]*$/u;
const EXPORTED =
  /^export\s+(?:async\s+)?(?:function|const|class)\s+(?<name>[A-Za-z_$][\w$]*)/mu;

/** The barrel a format keeps next to its icons, or null for none. */
export const barrelFile = (format: Format) => {
  switch (format) {
    case "react-ts":
    case "preact-ts":
    case "solid-ts": {
      return "index.ts";
    }
    case "react":
    case "preact":
    case "solid":
    case "vanilla": {
      return "index.js";
    }
    default: {
      return null;
    }
  }
};

/**
 * The barrel's import path for an icon file. Bundlers and TypeScript resolve
 * `.jsx`/`.tsx` without the extension (and TypeScript refuses it), while the
 * vanilla files are plain ES modules a browser may load directly, so those
 * keep `.js`.
 */
export const importPath = (filename: string, format: Format) =>
  format === "vanilla"
    ? `./${filename}`
    : `./${path.basename(filename, path.extname(filename))}`;

/** The name an icon file exports (`createBeakerIcon` for vanilla). */
export const exportedName = (code: string, fallback: string) =>
  EXPORTED.exec(code)?.groups?.name ?? fallback;

/**
 * Merges icon exports into a barrel: one `export { X } from "./x";` line per
 * name, deduplicated (the newest path wins) and sorted, after whatever else
 * the file held. Lines that rename or re-export types are left as written.
 */
export const mergeBarrel = (existing: string, entries: BarrelEntry[]) => {
  const kept: string[] = [];
  const exports = new Map<string, string>();
  for (const line of existing.split("\n")) {
    const groups = EXPORT_LINE.exec(line.trim())?.groups;
    const names = groups?.names?.split(",").map((name) => name.trim());
    const from = groups?.from;
    if (from && names?.every((name) => IDENTIFIER.test(name) || name === "")) {
      for (const name of names) {
        if (name) {
          exports.set(name, from);
        }
      }
    } else {
      kept.push(line);
    }
  }
  for (const { name, from } of entries) {
    exports.set(name, from);
  }
  const sorted = [...exports];
  // oxlint-disable-next-line unicorn/no-array-sort -- toSorted needs Node 20 and this CLI supports 18; the array is a fresh copy.
  sorted.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  const lines = sorted.map(
    ([name, from]) => `export { ${name} } from "${from}";`
  );
  const preamble = kept.join("\n").trim();
  return `${preamble ? `${preamble}\n\n` : ""}${lines.join("\n")}\n`;
};
