import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

import { installSkill } from "../src/skill.js";

const bundle = (version: string, files: Record<string, string>) => ({
  files: Object.entries(files).map(([file, content]) => ({
    content,
    path: file,
  })),
  name: "icon-design",
  version,
});

test("an update replaces the skill whole and leaves nothing else behind", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "skill-"));
  try {
    const first = await installSkill(
      bundle("1", { "SKILL.md": "one", "references/old.md": "old" }),
      root
    );
    assert.equal(first.updated, false);

    const second = await installSkill(bundle("2", { "SKILL.md": "two" }), root);
    assert.equal(second.updated, true);
    assert.deepEqual(await readdir(root), ["icon-design"]);
    assert.deepEqual(await readdir(second.dir), ["SKILL.md"]);
    assert.equal(
      await readFile(path.join(second.dir, "SKILL.md"), "utf-8"),
      "two"
    );
  } finally {
    await rm(root, { force: true, recursive: true });
  }
});

test("a bundle that writes outside its folder leaves the installed skill alone", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "skill-"));
  try {
    const { dir } = await installSkill(
      bundle("1", { "SKILL.md": "one" }),
      root
    );
    await assert.rejects(
      installSkill(bundle("2", { "../../evil.md": "x" }), root),
      /outside its folder/u
    );
    assert.equal(await readFile(path.join(dir, "SKILL.md"), "utf-8"), "one");
  } finally {
    await rm(root, { force: true, recursive: true });
  }
});
