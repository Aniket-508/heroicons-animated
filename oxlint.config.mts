import { defineConfig } from "oxlint";
import angular from "ultracite/oxlint/angular";
import astro from "ultracite/oxlint/astro";
import core from "ultracite/oxlint/core";
import react from "ultracite/oxlint/react";
import reactNative from "ultracite/oxlint/react-native";
import solid from "ultracite/oxlint/solid";
import svelte from "ultracite/oxlint/svelte";
import vue from "ultracite/oxlint/vue";

export default defineConfig({
  env: core.env,
  extends: [core, react, solid, vue, svelte, angular, astro, reactNative],
  ignorePatterns: core.ignorePatterns,
  // The project's exceptions to Ultracite, carried over from its Biome config.
  rules: {
    curly: "off",
    "no-nested-ternary": "off",
    "no-unused-vars": "off",
    "unicorn/no-nested-ternary": "off",
    "unicorn/no-array-for-each": "off",
    "typescript/consistent-type-definitions": "off",
    "typescript/no-explicit-any": "off",
    "import/no-namespace": "off",
    "oxc/no-barrel-file": "off",
    "react/no-array-index-key": "off",
    "react-hooks/rules-of-hooks": "off",
    "jsx-a11y/no-noninteractive-element-interactions": "off",
    "jsx-a11y/no-static-element-interactions": "off",
  },
  overrides: [
    {
      // React Bits' Lanyard, vendored close to upstream so updates diff
      // cleanly: its physics loops and colour parsing are written in its own
      // style (++, bit shifts, `!` on refs set before use). Its image loads
      // never reject, and it mirrors props into a ref during render on purpose.
      files: ["apps/web/components/ui/lanyard.tsx"],
      rules: {
        complexity: "off",
        "no-bitwise": "off",
        "no-plusplus": "off",
        "no-shadow": "off",
        "require-unicode-regexp": "off",
        "promise/always-return": "off",
        "promise/catch-or-return": "off",
        "react/refs": "off",
        "typescript/method-signature-style": "off",
        "typescript/no-non-null-assertion": "off",
        "unicorn/consistent-function-scoping": "off",
        "unicorn/prefer-add-event-listener": "off",
        "unicorn/prefer-dom-node-remove": "off",
      },
    },
    {
      // Blume names each island's MDX tag after its file: PascalCase.
      files: ["apps/web/islands/**"],
      rules: { "unicorn/filename-case": "off" },
    },
    {
      // Astro components are PascalCase by convention.
      files: ["packages/astro/**/*.astro"],
      rules: { "unicorn/filename-case": "off" },
    },
    {
      // The icons name their animated elements `<Motion.path>`, and Solid lists
      // need no `key`. React's render rules don't apply either: a Solid
      // component runs once, so a ref callback assigning a local and a
      // `dynamic()` component made in the body are both fine.
      files: ["packages/solid/**"],
      rules: {
        "react/display-name": "off",
        "react/immutability": "off",
        "react/jsx-key": "off",
        "react/jsx-pascal-case": "off",
        "react/static-components": "off",
      },
    },
    {
      // `Animated.createAnimatedComponent` is the only spelling every
      // supported Reanimated (>=3) exports.
      files: ["packages/react-native/**"],
      rules: {
        "import/no-named-as-default-member": "off",
        // Assigning a shared value's `value` is how Reanimated animates.
        "react/immutability": "off",
        // The React Compiler twin of `rules-of-hooks`, off for the project.
        "react/hooks": "off",
      },
    },
    {
      // Generated: an icon's states are SVG markup this repo ships, and an
      // idle drawing sits in a fragment however many paths it has.
      files: ["packages/preact/src/icons/**", "packages/hono/src/icon.tsx"],
      rules: {
        "react/jsx-no-useless-fragment": "off",
        "react/no-danger": "off",
      },
    },
    {
      // `class` is optional with no default: a default would render an empty
      // `class=""` where there is no attribute today.
      files: ["packages/vue/src/icons/**"],
      rules: { "vue/require-default-prop": "off" },
    },
    {
      // shadcn/ui components, kept as the CLI generates them.
      files: ["apps/web/components/ui/**"],
      rules: {
        "func-style": "off",
        "no-use-before-define": "off",
        "jsx-a11y/prefer-tag-over-role": "off",
        "jsx-a11y/click-events-have-key-events": "off",
        "react/jsx-no-constructed-context-values": "off",
      },
    },
  ],
});
