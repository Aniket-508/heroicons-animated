/**
 * Times mounting the React package's icons in Chrome: every icon, `--copies`
 * times over, in one `flushSync` render, as a fresh page would (cold) and
 * once more after unmounting (warm). With `--base <git-ref>` it times the
 * icons at that commit too, on the same page setup, for a before/after.
 *
 *   pnpm icons:bench [--base <git-ref>] [--copies 4] [--runs 9]
 *
 * Reports medians: `commit`, the render and its effects (flushSync), and
 * `main thread`, all main-thread work from the render until the page has
 * been idle for 500 ms (Motion's frame work included). Production React,
 * minified bundles. Needs Google Chrome installed.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";

import { build } from "esbuild";
import { chromium } from "playwright-core";

const ROOT = process.cwd();
const { values: args } = parseArgs({
  options: {
    base: { type: "string" },
    copies: { default: "4", type: "string" },
    runs: { default: "9", type: "string" },
  },
});
const COPIES = Number(args.copies);
const RUNS = Number(args.runs);

const dir = mkdtempSync(path.join(tmpdir(), "bench-mount-"));
const motion = realpathSync(
  path.join(ROOT, "packages/react/node_modules/motion")
);

const PAGE = `
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import * as Icons from "@icons";

const all = Object.values(Icons).filter((value) => typeof value === "object");
const host = document.createElement("div");
document.body.append(host);
let root;

window.iconCount = all.length;
window.mount = (copies) => {
  root = createRoot(host);
  const items = [];
  for (let copy = 0; copy < copies; copy += 1) {
    for (const [index, Icon] of all.entries()) {
      items.push(createElement(Icon, { key: copy + "-" + index }));
    }
  }
  const start = performance.now();
  flushSync(() => root.render(items));
  return performance.now() - start;
};
window.unmount = () => {
  root.unmount();
};
`;

/** One page bundling the React icons in `src` (a packages/react/src). */
const bundle = async (label: string, src: string) => {
  const out = await build({
    alias: {
      "@/lib/create-icon": path.join(src, "lib/create-icon.tsx"),
      "@/lib/types": path.join(src, "lib/types.ts"),
      "@/lib/utils": path.join(src, "lib/utils.ts"),
      "@icons": path.join(src, "icons/index.ts"),
      motion,
    },
    bundle: true,
    define: { "process.env.NODE_ENV": '"production"' },
    format: "iife",
    jsx: "automatic",
    minify: true,
    nodePaths: [
      path.join(ROOT, "apps/web/node_modules"),
      path.join(ROOT, "packages/react/node_modules"),
    ],
    stdin: { contents: PAGE, loader: "js", resolveDir: ROOT },
    write: false,
  });
  const code = out.outputFiles[0]?.text ?? "";
  const file = path.join(dir, `${label}.html`);
  writeFileSync(
    file,
    `<!doctype html><meta charset="utf-8"><body><script>${code}</script></body>`
  );
  return { bytes: code.length, file, label };
};

const pages = [];
if (args.base) {
  const base = path.join(dir, "base");
  execFileSync("sh", [
    "-c",
    `mkdir -p "${base}" && git archive "${args.base}" packages/react/src | tar -x -C "${base}"`,
  ]);
  pages.push(
    await bundle(`base (${args.base})`, path.join(base, "packages/react/src"))
  );
}
pages.push(await bundle("current", path.join(ROOT, "packages/react/src")));

const median = (values: number[]) => {
  const sorted = values.toSorted((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)] ?? 0;
};

const browser = await chromium.launch({ channel: "chrome" });

/** Main-thread task time so far, in ms. */
const taskTime = async (cdp: import("playwright-core").CDPSession) => {
  const { metrics } = await cdp.send("Performance.getMetrics");
  return (
    (metrics.find((metric) => metric.name === "TaskDuration")?.value ?? 0) *
    1000
  );
};

const measure = async (
  page: import("playwright-core").Page,
  cdp: import("playwright-core").CDPSession
) => {
  const before = await taskTime(cdp);
  const commit = await page.evaluate((copies) => window.mount(copies), COPIES);
  await page.waitForTimeout(500);
  return { commit, main: (await taskTime(cdp)) - before };
};

declare global {
  interface Window {
    iconCount: number;
    mount: (copies: number) => number;
    unmount: () => void;
  }
}

const rows: string[] = [];
let icons = 0;
for (const { bytes, file, label } of pages) {
  const cold = { commit: [] as number[], main: [] as number[] };
  const warm = { commit: [] as number[], main: [] as number[] };
  for (let run = 0; run < RUNS; run += 1) {
    // A fresh page per run: the cold mount is a first visit's.
    // oxlint-disable-next-line no-await-in-loop
    const page = await browser.newPage();
    // oxlint-disable-next-line no-await-in-loop
    const cdp = await page.context().newCDPSession(page);
    // oxlint-disable-next-line no-await-in-loop
    await cdp.send("Performance.enable");
    // oxlint-disable-next-line no-await-in-loop
    await page.goto(`file://${file}`);
    // oxlint-disable-next-line no-await-in-loop
    icons = await page.evaluate(() => window.iconCount);
    // oxlint-disable-next-line no-await-in-loop
    const first = await measure(page, cdp);
    cold.commit.push(first.commit);
    cold.main.push(first.main);
    // oxlint-disable-next-line no-await-in-loop
    await page.evaluate(() => window.unmount());
    // oxlint-disable-next-line no-await-in-loop
    const second = await measure(page, cdp);
    warm.commit.push(second.commit);
    warm.main.push(second.main);
    // oxlint-disable-next-line no-await-in-loop
    await page.close();
  }
  const ms = (values: number[]) => `${median(values).toFixed(1)} ms`;
  rows.push(
    `| ${label} | ${ms(cold.commit)} | ${ms(cold.main)} | ${ms(warm.commit)} | ${ms(warm.main)} | ${(bytes / 1024).toFixed(0)} KiB |`
  );
}
await browser.close();
rmSync(dir, { force: true, recursive: true });

console.log(
  `${icons} icons × ${COPIES} = ${icons * COPIES} mounted, median of ${RUNS} runs\n`
);
console.log(
  "| icons | cold commit | cold main thread | warm commit | warm main thread | page bundle |"
);
console.log("|---|---|---|---|---|---|");
console.log(rows.join("\n"));
