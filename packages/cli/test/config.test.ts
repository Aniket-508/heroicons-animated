import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";

import {
  apiBase,
  configPath,
  removeKey,
  resolveKey,
  writeConfig,
} from "../src/config.js";

describe("configPath", () => {
  test("uses ~/.config without XDG_CONFIG_HOME", () => {
    assert.equal(
      configPath({}, "/home/ada"),
      path.join("/home/ada", ".config", "heroicons-animated", "config.json")
    );
  });

  test("respects an absolute XDG_CONFIG_HOME and ignores a relative one", () => {
    assert.equal(
      configPath({ XDG_CONFIG_HOME: "/xdg" }, "/home/ada"),
      path.join("/xdg", "heroicons-animated", "config.json")
    );
    assert.equal(
      configPath({ XDG_CONFIG_HOME: "relative" }, "/home/ada"),
      path.join("/home/ada", ".config", "heroicons-animated", "config.json")
    );
  });
});

/** The permission bits as octal digits, e.g. "600". */
const permissions = async (target: string) => {
  const { mode } = await stat(target);
  return mode.toString(8).slice(-3);
};

describe("config file", () => {
  let home: string;
  let file: string;

  before(async () => {
    home = await mkdtemp(path.join(tmpdir(), "heroicons-animated-config-"));
    file = configPath({ XDG_CONFIG_HOME: home });
  });

  after(async () => {
    await rm(home, { force: true, recursive: true });
  });

  test(
    "is written readable by its owner only, even over a looser file",
    { skip: process.platform === "win32" },
    async () => {
      await writeConfig(file, { key: "FIRST" });
      assert.equal(await permissions(file), "600");
      assert.equal(
        await permissions(path.join(home, "heroicons-animated")),
        "700"
      );

      await writeFile(file, "{}", { mode: 0o644 });
      await writeConfig(file, { key: "SECOND" });
      assert.equal(await permissions(file), "600");
      assert.deepEqual(JSON.parse(await readFile(file, "utf-8")), {
        key: "SECOND",
      });
    }
  );

  test("the environment's key wins over the saved one", async () => {
    await writeConfig(file, { key: "SAVED" });
    assert.deepEqual(await resolveKey({}, file), {
      key: "SAVED",
      source: "config",
    });
    assert.deepEqual(
      await resolveKey({ HEROICONS_ANIMATED_KEY: " FROM-ENV " }, file),
      { key: "FROM-ENV", source: "env" }
    );
  });

  test("logout removes the key, and the file once it is empty", async () => {
    await writeConfig(file, { key: "SAVED" });
    assert.equal(await removeKey(file), true);
    assert.equal(await resolveKey({}, file), null);
    assert.equal(await removeKey(file), false);
  });

  test("a broken file is reported with its file", async () => {
    await writeFile(file, "{ not json");
    await assert.rejects(resolveKey({}, file), (error: Error) =>
      error.message.includes(file)
    );
  });
});

test("apiBase defaults to the site and drops a trailing slash", () => {
  assert.equal(apiBase({}), "https://www.heroicons-animated.com");
  assert.equal(
    apiBase({ HEROICONS_ANIMATED_API: "http://localhost:4321/" }),
    "http://localhost:4321"
  );
});
