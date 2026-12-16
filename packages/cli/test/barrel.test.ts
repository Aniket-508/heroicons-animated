import assert from "node:assert/strict";
import { describe, test } from "node:test";

import {
  barrelFile,
  exportedName,
  importPath,
  mergeBarrel,
} from "../src/barrel.js";

describe("mergeBarrel", () => {
  test("starts a barrel sorted by name", () => {
    assert.equal(
      mergeBarrel("", [
        { from: "./bolt", name: "BoltIcon" },
        { from: "./beaker", name: "BeakerIcon" },
      ]),
      'export { BeakerIcon } from "./beaker";\nexport { BoltIcon } from "./bolt";\n'
    );
  });

  test("merges into existing exports without duplicates", () => {
    const existing = [
      'export { BoltIcon } from "./bolt";',
      "export { AcademicCapIcon, BeakerIcon } from './old-beaker'",
      "",
    ].join("\n");
    assert.equal(
      mergeBarrel(existing, [
        { from: "./beaker", name: "BeakerIcon" },
        { from: "./bolt", name: "BoltIcon" },
      ]),
      [
        'export { AcademicCapIcon } from "./old-beaker";',
        'export { BeakerIcon } from "./beaker";',
        'export { BoltIcon } from "./bolt";',
        "",
      ].join("\n")
    );
  });

  test("keeps everything that is not a plain icon export", () => {
    const existing = [
      "// Icons from heroicons-animated.",
      'export * from "./extra";',
      'export { default as Logo } from "./logo";',
      'export { BoltIcon } from "./bolt";',
      "",
    ].join("\n");
    assert.equal(
      mergeBarrel(existing, [{ from: "./beaker", name: "BeakerIcon" }]),
      [
        "// Icons from heroicons-animated.",
        'export * from "./extra";',
        'export { default as Logo } from "./logo";',
        "",
        'export { BeakerIcon } from "./beaker";',
        'export { BoltIcon } from "./bolt";',
        "",
      ].join("\n")
    );
  });

  test("is stable: merging what is already there changes nothing", () => {
    const once = mergeBarrel("", [{ from: "./beaker", name: "BeakerIcon" }]);
    assert.equal(
      mergeBarrel(once, [{ from: "./beaker", name: "BeakerIcon" }]),
      once
    );
  });
});

describe("barrel helpers", () => {
  test("only component formats that import by name get a barrel", () => {
    assert.equal(barrelFile("react-ts"), "index.ts");
    assert.equal(barrelFile("solid"), "index.js");
    assert.equal(barrelFile("vanilla"), "index.js");
    assert.equal(barrelFile("vue"), null);
    assert.equal(barrelFile("svg"), null);
  });

  test("imports drop the extension except for plain ES modules", () => {
    assert.equal(importPath("beaker-sharp.tsx", "react-ts"), "./beaker-sharp");
    assert.equal(importPath("beaker.js", "vanilla"), "./beaker.js");
  });

  test("finds the exported name in the code", () => {
    assert.equal(
      exportedName(
        "const svg = 1;\nexport function createBeakerIcon() {}",
        "BeakerIcon"
      ),
      "createBeakerIcon"
    );
    assert.equal(exportedName("<svg/>", "BeakerIcon"), "BeakerIcon");
  });
});
