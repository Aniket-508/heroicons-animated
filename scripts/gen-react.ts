/**
 * Writes the React icons, `packages/react/src/icons/<name>.tsx`, from the
 * icon specs (`icons/<name>.json`): each is the spec handed to `createIcon`,
 * which draws it and plays it with the shared player.
 *
 *   pnpm icons:react          write them
 *   pnpm icons:check          fail if any is missing, stale or stray
 */
import {
  existsSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SPECS_DIR = path.join(ROOT, "icons");
const OUT_DIR = path.join(ROOT, "packages/react/src/icons");
const CHECK = process.argv.includes("--check");

/**
 * `squares-2x2` → `Squares2X2`: each word capitalized, and a letter after a
 * digit too (`3d` → `3D`), as Heroicons names its React components.
 */
const pascal = (name: string) =>
  name
    .split("-")
    .map((word) =>
      word.replaceAll(/(?:^|(?<=\d))[a-z]/gu, (letter) => letter.toUpperCase())
    )
    .join("");

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/u;

/** A spec as a TypeScript literal: bare keys where they can be, `Infinity` a number. */
const literal = (value: unknown, indent = ""): string => {
  if (value === "Infinity") {
    return "Infinity";
  }
  if (Array.isArray(value)) {
    if (value.every((item) => typeof item !== "object" || item === null)) {
      return `[${value.map((item) => literal(item)).join(", ")}]`;
    }
    const inner = `${indent}  `;
    return `[\n${value.map((item) => `${inner}${literal(item, inner)},`).join("\n")}\n${indent}]`;
  }
  if (typeof value === "object" && value !== null) {
    const entries = Object.entries(value);
    if (entries.length === 0) {
      return "{}";
    }
    const inner = `${indent}  `;
    const lines = entries.map(
      ([key, item]) =>
        `${inner}${IDENTIFIER.test(key) ? key : JSON.stringify(key)}: ${literal(item, inner)},`
    );
    return `{\n${lines.join("\n")}\n${indent}}`;
  }
  return JSON.stringify(value);
};

const iconFile = (name: string, spec: unknown) => {
  const component = `${pascal(name)}Icon`;
  return `"use client";

// Generated from icons/${name}.json by scripts/gen-react.ts; edit the spec.
import { createIcon } from "@/lib/create-icon";
import type { AnimatedIconHandle } from "@/lib/types";

export type ${component}Handle = AnimatedIconHandle;

export const ${component} = createIcon("${component}", ${literal(spec)});
`;
};

const names = readdirSync(SPECS_DIR)
  .filter((file) => file.endsWith(".json"))
  .map((file) => file.replace(/\.json$/u, ""))
  .toSorted();

const problems: string[] = [];
let written = 0;
for (const name of names) {
  const spec: unknown = JSON.parse(
    readFileSync(path.join(SPECS_DIR, `${name}.json`), "utf-8")
  );
  const out = path.join(OUT_DIR, `${name}.tsx`);
  const content = iconFile(name, spec);
  const current = existsSync(out) ? readFileSync(out, "utf-8") : undefined;
  if (current === content) {
    continue;
  }
  if (CHECK) {
    problems.push(
      `${name}.tsx is ${current === undefined ? "missing" : "out of date"}`
    );
  } else {
    writeFileSync(out, content);
    written += 1;
  }
}

const stray = readdirSync(OUT_DIR).filter(
  (file) =>
    file.endsWith(".tsx") && !names.includes(file.replace(/\.tsx$/u, ""))
);
for (const file of stray) {
  if (CHECK) {
    problems.push(`${file} has no icons/*.json spec`);
  } else {
    rmSync(path.join(OUT_DIR, file));
  }
}

for (const problem of problems) {
  console.error(`✗ packages/react/src/icons/${problem}`);
}
console.log(
  CHECK
    ? `Checked ${names.length} React icons; ${problems.length} problem(s)`
    : `Wrote ${written} React icons, removed ${stray.length}`
);
if (problems.length > 0) {
  process.exitCode = 1;
}
