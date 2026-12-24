/**
 * Builds the shadcn registry from the icon specs: one item per icon,
 * `apps/web/public/r/<name>.json`, holding a standalone Motion for React
 * component (scripts/lib/standalone.mts), one per module those share, and the
 * registry index, written to `apps/web/public/r/registry.json` and
 * `registry.json`.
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
const HOMEPAGE = "https://www.heroicons-animated.com";
const REACT_SRC = path.join(ROOT, "packages/react/src");

/** What the icons share, installed with the first icon that needs it. */
const SHARED = [
  {
    description: "Plays an animated icon on hover, click or mount",
    file: "hooks/use-icon-trigger.ts",
    type: "registry:hook",
  },
  {
    description: "Shows an animated icon as waiting, working, failed or done",
    file: "registry/icon-state.tsx",
    type: "registry:lib",
  },
];
const CHECK = process.argv.includes("--check");

// Sorted by file name, as the index always has been (`archive-box-x-mark`
// before `archive-box`).
const names = readdirSync(SPECS_DIR)
  .filter((file) => file.endsWith(".json"))
  .toSorted()
  .map((file) => file.replace(/\.json$/u, ""));

const shared = SHARED.map(({ description, file, type }) => {
  const content = readFileSync(path.join(REACT_SRC, file), "utf-8");
  const { base, name } = path.parse(file);
  return {
    name,
    title: name,
    description,
    type,
    registryDependencies: [] as string[],
    dependencies: content.includes('from "motion/react"') ? ["motion"] : [],
    files: [{ path: base, content, type }],
  };
});

const icons = await Promise.all(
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
      // Full URLs, so they resolve however the item itself was added.
      registryDependencies: [
        "use-icon-trigger",
        ...(spec.states ? ["icon-state"] : []),
      ].map((dependency) => `${HOMEPAGE}/r/${dependency}.json`),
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

const items = [...shared, ...icons];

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
  homepage: HOMEPAGE,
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
