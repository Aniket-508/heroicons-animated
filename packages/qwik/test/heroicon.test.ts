import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

import { jsx } from "@builder.io/qwik";

import * as icons from "../src/index";
import type { HeroiconProps } from "../src/index";

// Qwik's server expects a manifest and an environment that only Vite provides.
registerHooks({
  load: (url, context, nextLoad) => {
    const loaded = nextLoad(url, context);
    return url.endsWith("/qwik/dist/server.mjs")
      ? { ...loaded, source: `import.meta.env = {};\n${loaded.source}` }
      : loaded;
  },
  resolve: (specifier, context, next) =>
    specifier === "@qwik-client-manifest"
      ? {
          shortCircuit: true,
          url: "data:text/javascript,export const manifest = undefined",
        }
      : next(specifier, context),
});
const { renderToString } = await import("@builder.io/qwik/server");

const { BeakerIcon, PlusIcon, WrenchIcon, createHeroicon, ...others } = icons;

const render = async (
  Icon: typeof BeakerIcon,
  props: HeroiconProps = {}
): Promise<string> => {
  const { html } = await renderToString(jsx(Icon, props), {
    containerTagName: "div",
    qwikLoader: { include: "never" },
  });
  return html.match(/<svg.*<\/svg>/su)?.[0] ?? "";
};

test("renders an icon with defaults", async () => {
  const svg = await render(BeakerIcon);
  assert.match(svg, /class="heroicon heroicon-beaker"/u);
  assert.match(svg, /width="24"/u);
  assert.match(svg, /stroke="currentColor"/u);
  assert.match(svg, /aria-hidden="true"/u);
  assert.doesNotMatch(svg, /data-trigger|data-state|role=/u);
  assert.match(svg, /<path d="M9\.75/u);
});

test("takes options and other attributes", async () => {
  const svg = await render(BeakerIcon, {
    "aria-label": "Lab",
    class: "big",
    color: "red",
    id: "lab",
    size: 32,
    strokeWidth: 2,
    trigger: "mount",
  });
  assert.match(svg, /class="heroicon heroicon-beaker big"/u);
  assert.match(svg, /height="32"/u);
  assert.match(svg, /stroke="red"/u);
  assert.match(svg, /stroke-width="2"/u);
  assert.match(svg, /data-trigger="mount"/u);
  assert.match(svg, /role="img"/u);
  assert.match(svg, /id="lab"/u);
  assert.doesNotMatch(svg, /aria-hidden/u);
});

test("draws a state only if the icon has it", async () => {
  const working = await render(WrenchIcon, { state: "working" });
  assert.match(working, /data-state="working"/u);
  assert.match(working, /ha-wrench-working/u);
  assert.doesNotMatch(
    await render(PlusIcon, { state: "working" }),
    /data-state/u
  );
});

test("exports every icon as a component", () => {
  for (const [name, Icon] of Object.entries(others)) {
    assert.match(name, /Icon$/u);
    assert.equal(typeof Icon, "function");
  }
  assert.ok(Object.keys(others).length > 300);
  assert.equal(typeof createHeroicon, "function");
});
