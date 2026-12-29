import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

const fixture = path.join(import.meta.dirname, "fixture");
const output = path.join(fixture, ".output/public");

test("a Nuxt app renders the icons it uses, and ships no others", () => {
  execFileSync("pnpm", ["exec", "nuxt", "build", fixture], {
    cwd: path.join(import.meta.dirname, ".."),
    stdio: "inherit",
  });

  const html = readFileSync(path.join(output, "index.html"), "utf-8");
  assert.match(html, /<svg[^>]*width="32"/u);
  assert.match(html, /M9\.75 3\.104v5\.714/u);
  assert.match(html, /M21\.75 6\.75a4\.5/u);
  assert.doesNotMatch(html, /HeroBeakerIcon/iu);

  const scripts = readdirSync(path.join(output, "_nuxt"))
    .filter((file) => file.endsWith(".js"))
    .map((file) => readFileSync(path.join(output, "_nuxt", file), "utf-8"))
    .join("\n");
  assert.ok(scripts.includes("M9.75 3.104v5.714"));
  // The rocket's path, which the app doesn't use.
  assert.ok(!scripts.includes("M15.59 14.37"));
});
