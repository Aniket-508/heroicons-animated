/**
 * Writes every icon's motion spec to `icons/<name>.json` from the React
 * components, the current source of truth (see scripts/motion-spec/types.ts).
 *
 * For each icon it checks two things before writing:
 * - the round trip: an icon rendered from the spec alone hands Motion the
 *   same drawing, variants and hover program, so the spec loses nothing;
 * - that hovering the component plays what `startAnimation` plays, so one
 *   program describes both.
 *
 * `--check` writes nothing and fails if a spec file is missing or differs
 * from what the components give, or if either check fails.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";

import { build } from "esbuild";
import type { Plugin } from "esbuild";

import type { IconSpec } from "../packages/shared/src/spec";
import type { Recordable } from "./motion-spec/record";
import type * as Record from "./motion-spec/record";

const ROOT = process.cwd();
const ICONS_SRC = path.join(ROOT, "packages/react/src/icons");
const OUT_DIR = path.join(ROOT, "icons");
const MOCKS = path.join(ROOT, "scripts/motion-spec/mock");
const CHECK = process.argv.includes("--check");

// The components import React, Motion and the class helper; the recording
// runs them against the mocks instead.
const MOCKED: Record<string, string> = {
  "@/lib/utils": "utils.ts",
  "motion/react": "motion.ts",
  react: "react.ts",
  "react/jsx-runtime": "jsx-runtime.ts",
};

const mocks: Plugin = {
  name: "motion-spec-mocks",
  setup: (builder) => {
    builder.onResolve(
      // esbuild runs the filter in Go, which takes no `u` flag.
      // oxlint-disable-next-line require-unicode-regexp
      { filter: /^(?:react|react\/jsx-runtime|motion\/react|@\/lib\/utils)$/ },
      ({ path: request }) => ({ path: path.join(MOCKS, MOCKED[request] ?? "") })
    );
  },
};

const files = readdirSync(ICONS_SRC)
  .filter((file) => file.endsWith(".tsx"))
  .toSorted();

// One bundle: every component, the spec renderer and the recorder, so they
// all share one copy of the mocks' state.
const entry = [
  ...files.map(
    (file, index) =>
      `export * as i${index} from ${JSON.stringify(path.join(ICONS_SRC, file))};`
  ),
  `export { SpecIcon } from ${JSON.stringify(path.join(ROOT, "scripts/motion-spec/spec-icon.tsx"))};`,
  `export * as recorder from ${JSON.stringify(path.join(ROOT, "scripts/motion-spec/record.ts"))};`,
].join("\n");

const bundled = await build({
  bundle: true,
  format: "esm",
  jsx: "automatic",
  platform: "node",
  plugins: [mocks],
  stdin: { contents: entry, loader: "ts", resolveDir: ROOT },
  write: false,
});
const code = bundled.outputFiles[0]?.text ?? "";
// The bundle is built above, in memory: there is no module to import statically.
const loaded: Record<string, Record<string, unknown>> = await import(
  `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`
);
const SpecIcon = loaded.SpecIcon as unknown as Recordable;
const { fromJson, recordIcon, toJson } =
  loaded.recorder as unknown as typeof Record;

/** JSON with keys sorted, so key order never counts as a difference. */
const canonical = (value: unknown): string =>
  JSON.stringify(value, (_, item) =>
    item && typeof item === "object" && !Array.isArray(item)
      ? Object.fromEntries(
          Object.entries(item).toSorted(([a], [b]) => a.localeCompare(b))
        )
      : item
  );

const problems: string[] = [];
let written = 0;
if (!CHECK) {
  mkdirSync(OUT_DIR, { recursive: true });
}

for (const [index, file] of files.entries()) {
  const name = file.replace(/\.tsx$/u, "");
  const exports = loaded[`i${index}`] ?? {};
  const component = Object.values(exports).find(
    (value): value is Recordable =>
      typeof value === "object" && value !== null && "render" in value
  );
  if (!component) {
    problems.push(`${name}: no component export`);
    continue;
  }
  let spec: IconSpec;
  // One icon at a time: the recorder's mocks hold one render's state.
  try {
    // oxlint-disable-next-line no-await-in-loop
    const recorded = await recordIcon(name, component);
    ({ spec } = recorded);
    if (!recorded.hoverMatches) {
      problems.push(
        `${name}: hovering plays something other than startAnimation`
      );
    }
    // oxlint-disable-next-line no-await-in-loop
    const { spec: again } = await recordIcon(name, SpecIcon, { spec });
    if (canonical({ ...again, name }) !== canonical(spec)) {
      problems.push(`${name}: the spec does not round-trip`);
    }
  } catch (error) {
    problems.push((error as Error).message);
    continue;
  }

  const out = path.join(OUT_DIR, `${name}.json`);
  if (CHECK) {
    if (!existsSync(out)) {
      problems.push(`${name}: icons/${name}.json is missing`);
    } else if (
      canonical(fromJson(readFileSync(out, "utf-8"))) !== canonical(spec)
    ) {
      problems.push(`${name}: icons/${name}.json is out of date`);
    }
  } else if (
    !existsSync(out) ||
    canonical(fromJson(readFileSync(out, "utf-8"))) !== canonical(spec)
  ) {
    // Unchanged specs keep their file as formatted.
    writeFileSync(out, toJson(spec));
    written += 1;
  }
}

if (CHECK) {
  const stray = existsSync(OUT_DIR)
    ? readdirSync(OUT_DIR).filter(
        (file) =>
          file.endsWith(".json") &&
          !files.includes(file.replace(/\.json$/u, ".tsx"))
      )
    : [];
  problems.push(...stray.map((file) => `icons/${file}: no React component`));
}

for (const problem of problems) {
  console.error(`✗ ${problem}`);
}
console.log(
  CHECK
    ? `Checked ${files.length} icon specs; ${problems.length} problem(s)`
    : `Wrote ${written} icon specs to icons/; ${problems.length} problem(s)`
);
if (problems.length > 0) {
  process.exitCode = 1;
}
