import assert from "node:assert/strict";
import { test } from "node:test";

import { frameworkOf, importInsertion, snippetOf } from "../src/snippets";
import type { Framework } from "../src/snippets";

const icon = { body: '<path d="M0 0"/>', name: "arrow-path" };

const insert = (code: string, framework: Framework): string => {
  const { statement = "" } = snippetOf(icon, framework);
  const at = importInsertion(code, framework, statement);
  return at ? code.slice(0, at.offset) + at.text + code.slice(at.offset) : code;
};

test("picks a framework from the language and the packages", () => {
  assert.equal(frameworkOf("typescriptreact", []), "react");
  assert.equal(
    frameworkOf("typescriptreact", ["react", "@heroicons-animated/solid"]),
    "solid"
  );
  assert.equal(frameworkOf("vue", []), "vue");
  assert.equal(frameworkOf("blade", []), "blade");
  assert.equal(frameworkOf("html", []), "svg");
});

test("writes each framework's own spelling", () => {
  assert.equal(snippetOf(icon, "react").text, "<ArrowPathIcon />");
  assert.equal(snippetOf(icon, "svelte").text, "<ArrowPath />");
  assert.equal(
    snippetOf(icon, "hono").statement,
    'import { ArrowPath } from "@heroicons-animated/hono";'
  );
  assert.equal(
    snippetOf(icon, "blade").text,
    '<x-heroicon name="arrow-path" />'
  );
  assert.equal(snippetOf(icon, "erb").text, '<%= heroicon "arrow-path" %>');
  assert.equal(
    snippetOf(icon, "razor").text,
    '<Heroicon Icon="Heroicons.ArrowPath" />'
  );
  assert.match(snippetOf(icon, "svg").text, /^<svg.*M0 0.*<\/svg>$/u);
});

test("adds an import once, where it belongs", () => {
  const react = 'import { ArrowPathIcon } from "@heroicons-animated/react";\n';
  assert.equal(insert("const a = 1;\n", "react"), `${react}const a = 1;\n`);
  assert.equal(
    insert('"use client";\n\nconst a = 1;\n', "react"),
    `"use client";\n${react}\nconst a = 1;\n`
  );
  assert.equal(insert(react, "react"), react);

  const vue = 'import { ArrowPathIcon } from "@heroicons-animated/vue";\n';
  assert.equal(
    insert('<script setup lang="ts">\n</script>\n', "vue"),
    `<script setup lang="ts">\n${vue}</script>\n`
  );
  assert.equal(
    insert("<template />\n", "vue"),
    `<script setup>\n${vue}</script>\n\n<template />\n`
  );
  assert.equal(
    insert("---\nconst a = 1;\n---\n", "astro"),
    '---\nimport { ArrowPathIcon } from "@heroicons-animated/astro";\nconst a = 1;\n---\n'
  );
});
