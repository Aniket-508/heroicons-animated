/**
 * Builds the shadcn registry from the icon specs: one item per icon,
 * `apps/web/public/r/<name>.json`, holding a standalone Motion for React
 * component (scripts/lib/standalone.mts), and the registry index, written to
 * `apps/web/public/r/registry.json` and `registry.json`.
 *
 *   pnpm build-registry           write them
 *   pnpm build-registry --check   fail if any is missing, stale or stray
 */
import {
  existsSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";

import type { IconSpec } from "../packages/shared/src/spec";
import { formatAs, standaloneIcon } from "./lib/standalone.mts";

const ROOT = process.cwd();
const SPECS_DIR = path.join(ROOT, "icons");
const ITEMS_DIR = path.join(ROOT, "apps/web/public/r");
const INDEXES = [
  path.join(ITEMS_DIR, "registry.json"),
  path.join(ROOT, "registry.json"),
];
const CHECK = process.argv.includes("--check");

// Sorted by file name, as the index always has been (`archive-box-x-mark`
// before `archive-box`).
const names = readdirSync(SPECS_DIR)
  .filter((file) => file.endsWith(".json"))
  .toSorted()
  .map((file) => file.replace(/\.json$/u, ""));

const items = await Promise.all(
  names.map(async (name) => {
    // "Infinity" stays a string here; the generator writes it as the number.
    const spec = JSON.parse(
      readFileSync(path.join(SPECS_DIR, `${name}.json`), "utf-8")
    ) as IconSpec;
    return {
      name,
      title: name,
      description: `Animated ${name} icon for React`,
      type: "registry:ui",
      registryDependencies: [],
      dependencies: ["motion"],
      files: [
        {
          path: `${name}.tsx`,
          content: await standaloneIcon(spec),
          type: "registry:ui",
        },
      ],
    };
  })
);

// Indented first: the formatter keeps objects that start expanded expanded.
const json = (value: unknown) =>
  formatAs("registry.json", JSON.stringify(value, null, 2));
const outputs = new Map<string, string>(
  await Promise.all(
    items.map(
      async (item) =>
        [
          path.join(ITEMS_DIR, `${item.name}.json`),
          await json({
            $schema: "https://ui.shadcn.com/schema/registry-item.json",
            ...item,
          }),
        ] as const
    )
  )
);
const index = await json({
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "heroicons-animated",
  homepage: "https://www.heroicons-animated.com",
  items: items.map(({ files, ...item }) => ({
    ...item,
    files: files.map(({ content: _, ...file }) => file),
  })),
});
for (const file of INDEXES) {
  outputs.set(file, index);
}

const problems: string[] = [];
let written = 0;
for (const [file, content] of outputs) {
  const current = existsSync(file) ? readFileSync(file, "utf-8") : undefined;
  if (current === content) {
    continue;
  }
  if (CHECK) {
    problems.push(
      `${path.relative(ROOT, file)} is ${current === undefined ? "missing" : "out of date"}`
    );
  } else {
    writeFileSync(file, content);
    written += 1;
  }
}

const stray = readdirSync(ITEMS_DIR)
  .map((file) => path.join(ITEMS_DIR, file))
  .filter((file) => file.endsWith(".json") && !outputs.has(file));
for (const file of stray) {
  if (CHECK) {
    problems.push(`${path.relative(ROOT, file)} has no icons/*.json spec`);
  } else {
    rmSync(file);
  }
}

for (const problem of problems) {
  console.error(`✗ ${problem}`);
}
console.log(
  CHECK
    ? `Checked ${items.length} registry items; ${problems.length} problem(s)`
    : `Wrote ${written} registry files, removed ${stray.length}`
);
if (problems.length > 0) {
  process.exitCode = 1;
}
