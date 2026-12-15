/**
 * Checks, in Chrome, that the shared player animates every icon exactly as
 * its React component does: both are drawn on one page, started and stopped
 * on the same frame, and every node's geometry and computed presentation is
 * compared frame by frame (to two decimals, ids aside, within one frame).
 *
 *   pnpm icons:compare [names…]
 *
 * Needs Google Chrome installed (playwright-core drives it, nothing is
 * downloaded).
 */
import {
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
import { chromium } from "playwright-core";

const ROOT = process.cwd();
const START_MS = 1800;
const STOP_MS = 1000;
const TABS = 6;

const names = process.argv.slice(2).length
  ? process.argv.slice(2)
  : readdirSync(path.join(ROOT, "icons"))
      .filter((file) => file.endsWith(".json"))
      .map((file) => file.replace(/\.json$/u, ""))
      .toSorted();

const pascal = (name: string) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

// One Motion for the page, the one the React package is built against, so
// both drawings run on its frame loop; React DOM from the site.
const motion = realpathSync(
  path.join(ROOT, "packages/react/node_modules/motion")
);
const bundle = await build({
  alias: {
    "@/lib/utils": path.join(ROOT, "packages/react/src/lib/utils.ts"),
    motion,
  },
  bundle: true,
  define: { "process.env.NODE_ENV": '"production"' },
  entryPoints: [path.join(ROOT, "scripts/motion-spec/compare-page.ts")],
  format: "iife",
  jsx: "automatic",
  nodePaths: [
    path.join(ROOT, "apps/web/node_modules"),
    path.join(ROOT, "packages/react/node_modules"),
  ],
  write: false,
});
const dir = mkdtempSync(path.join(tmpdir(), "compare-motion-"));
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
  await page.goto(pathToFileURL(path.join(dir, "index.html")).href);
  for (let name = queue.shift(); name; name = queue.shift()) {
    const spec = readFileSync(
      path.join(ROOT, "icons", `${name}.json`),
      "utf-8"
    );
    // One icon at a time per tab: each owns the frame loop while it plays.
    // oxlint-disable-next-line no-await-in-loop
    const result = await page.evaluate(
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
