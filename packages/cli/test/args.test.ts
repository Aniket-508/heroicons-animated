import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { COMMANDS, helpText, parseCommand, UsageError } from "../src/args.js";

describe("parseCommand", () => {
  test("help and version", () => {
    assert.deepEqual(parseCommand([]), { kind: "help" });
    assert.deepEqual(parseCommand(["--help"]), { kind: "help" });
    assert.deepEqual(parseCommand(["help", "add"]), {
      command: "add",
      kind: "help",
    });
    assert.deepEqual(parseCommand(["add", "-h"]), {
      command: "add",
      kind: "help",
    });
    assert.deepEqual(parseCommand(["--version"]), { kind: "version" });
  });

  test("add takes names and icon flags, long and short", () => {
    assert.deepEqual(
      parseCommand([
        "add",
        "beaker",
        "bolt",
        "-f",
        "react-ts",
        "--style",
        "outline,glass",
        "--sound",
        "--overwrite",
      ]),
      {
        command: "add",
        kind: "run",
        positionals: ["beaker", "bolt"],
        values: {
          format: "react-ts",
          overwrite: true,
          sound: true,
          style: "outline,glass",
        },
      }
    );
  });

  test("search keeps every word and its filters", () => {
    const parsed = parseCommand([
      "search",
      "arrow",
      "left",
      "--limit",
      "5",
      "-c",
      "arrows",
    ]);
    assert.equal(parsed.kind, "run");
    assert.deepEqual(parsed.kind === "run" && parsed.positionals, [
      "arrow",
      "left",
    ]);
    assert.deepEqual(parsed.kind === "run" && parsed.values, {
      category: "arrows",
      limit: "5",
    });
  });

  test("rejects unknown commands, unknown flags and wrong argument counts", () => {
    assert.throws(() => parseCommand(["install"]), UsageError);
    assert.throws(
      () => parseCommand(["add", "beaker", "--colour", "red"]),
      UsageError
    );
    assert.throws(() => parseCommand(["add"]), /Missing arguments/u);
    assert.throws(() => parseCommand(["search"]), /Missing arguments/u);
    assert.throws(
      () => parseCommand(["login", "ONE", "TWO"]),
      /Unexpected argument "TWO"/u
    );
    assert.throws(() => parseCommand(["whoami", "me"]), UsageError);
  });

  test("login's key is optional", () => {
    assert.deepEqual(parseCommand(["login"]), {
      command: "login",
      kind: "run",
      positionals: [],
      values: {},
    });
  });
});

test("every command has help listing its options", () => {
  for (const name of Object.keys(COMMANDS) as (keyof typeof COMMANDS)[]) {
    const text = helpText(name);
    assert.match(text, new RegExp(`^Usage: heroicons-animated ${name}`, "u"));
    for (const option of Object.keys(COMMANDS[name].options)) {
      assert.match(text, new RegExp(`--${option}\\b`, "u"));
    }
  }
  for (const name of Object.keys(COMMANDS)) {
    assert.match(helpText(), new RegExp(`\\n  ${name}\\b`, "u"));
  }
});
