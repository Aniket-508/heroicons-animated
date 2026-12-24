import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";

import { resolveSettings } from "../src/add.js";
import {
  defaultDir,
  detectFormat,
  detectProject,
  readProjectConfig,
} from "../src/project.js";

const deps = (...names: string[]) => ({
  dependencies: Object.fromEntries(names.map((name) => [name, "*"])),
});

describe("detectFormat", () => {
  test("maps each framework's packages to its format", () => {
    const cases: [string[], string][] = [
      [["next", "react"], "react"],
      [["react"], "react"],
      [["preact"], "preact"],
      [["solid-js"], "solid"],
      [["nuxt"], "vue"],
      [["vue"], "vue"],
      [["@sveltejs/kit"], "svelte"],
      [["@angular/core"], "angular"],
      [["astro", "react", "@astrojs/react"], "astro"],
      [["expo", "react"], "react-native"],
      [["react-native", "react"], "react-native"],
      [["hono"], "hono"],
      [["lodash"], "vanilla"],
    ];
    for (const [names, format] of cases) {
      assert.equal(
        detectFormat(deps(...names), false).format,
        format,
        names.join(",")
      );
    }
  });

  test("picks the -ts format only for frameworks that have one", () => {
    assert.equal(detectFormat(deps("next"), true).format, "react-ts");
    assert.equal(detectFormat(deps("expo"), true).format, "react-native-ts");
    assert.equal(detectFormat(deps("solid-js"), true).format, "solid-ts");
    assert.equal(detectFormat(deps("preact"), true).format, "preact-ts");
    assert.equal(detectFormat(deps("vue"), true).format, "vue");
    assert.equal(detectFormat(null, true).format, "vanilla");
  });

  test("reads devDependencies too", () => {
    assert.equal(
      detectFormat({ devDependencies: { svelte: "^5.0.0" } }, false).format,
      "svelte"
    );
  });
});

describe("project files", () => {
  let cwd: string;

  before(async () => {
    cwd = await mkdtemp(path.join(tmpdir(), "heroicons-animated-project-"));
  });

  after(async () => {
    await rm(cwd, { force: true, recursive: true });
  });

  test("detects from package.json and tsconfig.json, and picks the directory", async () => {
    await writeFile(
      path.join(cwd, "package.json"),
      JSON.stringify(deps("react"))
    );
    const plain = await detectProject(cwd);
    assert.equal(plain.format, "react");
    await writeFile(path.join(cwd, "tsconfig.json"), "{}");
    const typed = await detectProject(cwd);
    assert.equal(typed.format, "react-ts");

    assert.equal(await defaultDir(cwd, "react-ts"), "components/icons");
    assert.equal(await defaultDir(cwd, "svg"), "public/icons");
    await mkdir(path.join(cwd, "src"));
    assert.equal(await defaultDir(cwd, "react-ts"), "src/components/icons");
  });

  test("flags win over heroicons-animated.json, which wins over detection", async () => {
    await writeFile(
      path.join(cwd, "heroicons-animated.json"),
      JSON.stringify({ dir: "app/icons", format: "vue", style: "solid,glass" })
    );
    const project = await readProjectConfig(cwd);
    assert.deepEqual(project?.style, ["solid", "glass"]);

    const fromFile = await resolveSettings(cwd, {}, project);
    assert.equal(fromFile.format, "vue");
    assert.equal(fromFile.dir, "app/icons");

    const svg = await resolveSettings(cwd, { format: "svg" }, project);
    assert.equal(svg.dir, "public/icons");
    assert.deepEqual(svg.style, ["solid", "glass"]);

    await assert.rejects(
      resolveSettings(cwd, { style: "outline,shiny" }, project),
      /Unknown style "shiny"/u
    );
  });
});
