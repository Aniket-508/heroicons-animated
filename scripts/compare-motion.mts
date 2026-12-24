/**
 * Checks, in Chrome, that the React package's icons (the shared player)
 * animate every spec exactly as Motion for React does (the hand-written
 * components the specs were recorded from): both are drawn on one page,
 * started and stopped on the same frame, and every node's geometry and
 * computed presentation is compared frame by frame (to two decimals, ids
 * aside, within one frame).
 *
 *   pnpm icons:compare [--registry | --states] [names…]
 *
 * `--registry` checks the shadcn registry's standalone components
 * (apps/web/public/r) instead of the React package's. `--states` moves the
 * icons with states through every state, the package's against the registry's.
 *
 * Needs Google Chrome installed (playwright-core drives it, nothing is
 * downloaded).
 */
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { build } from "esbuild";
import type { Plugin } from "esbuild";
import { chromium } from "playwright-core";

const ROOT = process.cwd();
const START_MS = 1800;
const STOP_MS = 1000;
const TABS = 6;

const REGISTRY = process.argv.includes("--registry");
const STATES = process.argv.includes("--states");
const picked = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const allNames = readdirSync(path.join(ROOT, "icons"))
  .filter((file) => file.endsWith(".json"))
  .map((file) => file.replace(/\.json$/u, ""))
  .toSorted();
const hasStates = (name: string) =>
  "states" in
  JSON.parse(readFileSync(path.join(ROOT, "icons", `${name}.json`), "utf-8"));
const chosen = picked.length ? picked : allNames;
const names = STATES ? chosen.filter(hasStates) : chosen;

const pascal = (name: string) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

// One Motion for the page, so both drawings run on its frame loop: the one the
// React package is built against, and the site's for the states, as Motion for
// React 12.23 draws `code-bracket` without its waiting dashes. React DOM is the
// site's.
const motion = realpathSync(
  path.join(ROOT, STATES ? "apps/web" : "packages/react", "node_modules/motion")
);
const dir = mkdtempSync(path.join(tmpdir(), "compare-motion-"));

// The registry's components, written out as the shadcn CLI would install
// them. They stand in for the package's icon index, or beside it.
// esbuild runs the filter in Go, which takes no `u` flag.
/* oxlint-disable require-unicode-regexp */
const REPLACED = STATES
  ? /^registry-icons$/
  : /packages\/react\/src\/icons\/index$/;
/* oxlint-enable require-unicode-regexp */
const registry: Plugin = {
  name: "registry-icons",
  setup: (builder) => {
    builder.onResolve({ filter: REPLACED }, () => {
      const icons = path.join(dir, "registry");
      mkdirSync(icons);
      for (const name of names) {
        const item = JSON.parse(
          readFileSync(
            path.join(ROOT, "apps/web/public/r", `${name}.json`),
            "utf-8"
          )
        ) as { files: { content: string }[] };
        writeFileSync(
          path.join(icons, `${name}.tsx`),
          item.files[0]?.content ?? ""
        );
      }
      writeFileSync(
        path.join(icons, "index.ts"),
        names.map((name) => `export * from "./${name}";`).join("\n")
      );
      return { path: path.join(icons, "index.ts") };
    });
  },
};

const bundle = await build({
  alias: {
    "@/lib/create-icon": path.join(
      ROOT,
      "packages/react/src/lib/create-icon.tsx"
    ),
    "@/hooks/use-icon-trigger": path.join(
      ROOT,
      "packages/react/src/hooks/use-icon-trigger.ts"
    ),
    "@/lib/icon-state": path.join(
      ROOT,
      "packages/react/src/registry/icon-state.tsx"
    ),
    "@/lib/types": path.join(ROOT, "packages/react/src/lib/types.ts"),
    "@/lib/utils": path.join(ROOT, "packages/react/src/lib/utils.ts"),
    motion,
  },
  bundle: true,
  define: { "process.env.NODE_ENV": '"production"' },
  entryPoints: [
    path.join(
      ROOT,
      `scripts/motion-spec/${STATES ? "compare-states-page" : "compare-page"}.ts`
    ),
  ],
  format: "iife",
  jsx: "automatic",
  nodePaths: [
    path.join(ROOT, "apps/web/node_modules"),
    path.join(ROOT, "packages/react/node_modules"),
  ],
  plugins: REGISTRY || STATES ? [registry] : [],
  write: false,
});
writeFileSync(
  path.join(dir, "index.html"),
  `<!doctype html><meta charset="utf-8"><body><script>${bundle.outputFiles[0]?.text ?? ""}</script></body>`
);

const browser = await chromium.launch({ channel: "chrome" });
const failures: string[] = [];
let checked = 0;

const queue = [...names];
const worker = async () => {
  const page = await browser.newPage();
  await page.exposeBinding("drawnAlike", async ({ page: tab }) => {
    const shots = await Promise.all(
      ["reference", "tested"].map(async (role) => {
        const png = await tab
          .locator(`[data-compare="${role}"] > svg`)
          .screenshot();
        return png.toString("base64");
      })
    );
    // Chrome decodes the screenshots; the largest channel difference decides.
    const largest = await tab.evaluate(async (pngs) => {
      const pixels = await Promise.all(
        pngs.map(async (png) => {
          const response = await fetch(`data:image/png;base64,${png}`);
          const bitmap = await createImageBitmap(await response.blob());
          const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
          const context = canvas.getContext("2d");
          context?.drawImage(bitmap, 0, 0);
          return context?.getImageData(0, 0, bitmap.width, bitmap.height).data;
        })
      );
      const [a, b] = pixels;
      if (!(a && b)) {
        return 255;
      }
      let max = 0;
      for (const [index, value] of a.entries()) {
        max = Math.max(max, Math.abs(value - (b[index] ?? 0)));
      }
      return max;
    }, shots);
    // Edges antialias a little differently when Motion has set a resting
    // transform or a whole-path dash (up to ~65 of 255); a shape shown or
    // hidden, filled or moved differs by far more.
    return largest <= 128;
  });
  await page.goto(pathToFileURL(path.join(dir, "index.html")).href);
  for (let name = queue.shift(); name; name = queue.shift()) {
    const spec = readFileSync(
      path.join(ROOT, "icons", `${name}.json`),
      "utf-8"
    );
    // One icon at a time per tab: each owns the frame loop while it plays.
    // oxlint-disable-next-line no-await-in-loop
    const result = STATES
      ? // oxlint-disable-next-line no-await-in-loop
        await page.evaluate(
          (component) => window.compareStates(component),
          `${pascal(name)}Icon`
        )
      : // oxlint-disable-next-line no-await-in-loop
        await page.evaluate(
          ([component, text, start, stop]) =>
            window.compare(component, text, start, stop),
          [`${pascal(name)}Icon`, spec, START_MS, STOP_MS] as const
        );
    checked += 1;
    if (result.first) {
      failures.push(`${name}: ${result.first}`);
    }
  }
  await page.close();
};

await Promise.all(Array.from({ length: TABS }, worker));
await browser.close();
rmSync(dir, { force: true, recursive: true });

for (const failure of failures.toSorted()) {
  console.error(`✗ ${failure}`);
}
console.log(`Compared ${checked} icons in Chrome; ${failures.length} differ`);
if (failures.length > 0) {
  process.exitCode = 1;
}
