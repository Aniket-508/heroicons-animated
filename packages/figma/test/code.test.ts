import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import vm from "node:vm";

const root = path.join(import.meta.dirname, "..");
const read = (file: string) => readFileSync(path.join(root, file), "utf-8");

test("adds the picked icon to the middle of the view", () => {
  const node = {
    height: 24,
    name: "",
    rescale(scale: number) {
      node.width *= scale;
      node.height *= scale;
    },
    width: 24,
    x: 0,
    y: 0,
  };
  let svg = "";
  const figma = {
    createNodeFromSvg: (markup: string) => {
      svg = markup;
      return node;
    },
    currentPage: { selection: [] as unknown[] },
    notify: () => null,
    showUI: () => null,
    ui: { onmessage: (_message: unknown): void => undefined },
    viewport: { center: { x: 100, y: 50 } },
  };
  vm.runInNewContext(read("dist/code.js"), { __html__: "", figma });
  figma.ui.onmessage({
    body: '<path d="M0 0"/>',
    color: "#ff0000",
    name: "beaker",
    size: 48,
    stroke: Number.NaN,
  });

  assert.match(svg, /stroke="#ff0000" stroke-width="1\.5"/u);
  assert.match(svg, /<path d="M0 0"\/>/u);
  assert.equal(node.name, "heroicons/beaker");
  assert.deepEqual([node.width, node.x, node.y], [48, 76, 26]);
  assert.equal(figma.currentPage.selection.length, 1);
  assert.equal(figma.currentPage.selection[0], node);
});

test("the interface holds everything it needs", () => {
  const html = read("ui.html");
  assert.ok(html.includes("globalThis.HEROICONS = ["));
  assert.doesNotMatch(html, /\/\*(?:CSS|ICONS|PICKER)\*\/|<link|src=/u);
});
