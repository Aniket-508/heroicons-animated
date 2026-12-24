/**
 * Builds the shadcn registry from the React package: registry.json, and one
 * item per icon and per shared module in apps/web/public/r.
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "packages/react/src");
const OUT = path.join(ROOT, "apps/web/public/r");
const HOMEPAGE = "https://www.heroicons-animated.com";

/** What the icons share, installed with the first icon that needs it. */
const SHARED = [
  {
    description: "Plays an animated icon on hover, click or mount",
    file: "hooks/use-icon-trigger.ts",
    type: "registry:hook",
  },
  {
    description: "Shows an animated icon as waiting, working, failed or done",
    file: "lib/icon-state.tsx",
    type: "registry:lib",
  },
];

const SHARED_IMPORT = /from "@\/(?<module>hooks\/[\w-]+|lib\/icon-state)"/gu;

const toItem = (file: string, type: string, description: string) => {
  const content = readFileSync(path.join(SRC, file), "utf-8");
  const { base, name } = path.parse(file);
  const shared = new Set(
    [...content.matchAll(SHARED_IMPORT)].map((match) =>
      path.basename(match.groups?.module ?? "")
    )
  );
  const item = {
    name,
    title: name,
    description,
    type,
    // Full URLs, so they resolve however the item itself was added.
    registryDependencies: [...shared].map(
      (dependency) => `${HOMEPAGE}/r/${dependency}.json`
    ),
    dependencies: content.includes('from "motion/react"') ? ["motion"] : [],
  };
  return { content, item, path: base, type };
};

const items = [
  ...SHARED.map(({ description, file, type }) =>
    toItem(file, type, description)
  ),
  ...readdirSync(path.join(SRC, "icons"))
    .filter((file) => file.endsWith(".tsx"))
    .toSorted()
    .map((file) =>
      toItem(
        `icons/${file}`,
        "registry:ui",
        `Animated ${path.parse(file).name} icon for React`
      )
    ),
];

const write = (file: string, value: unknown) => {
  writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
  return file;
};

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "heroicons-animated",
  homepage: HOMEPAGE,
  items: items.map(({ item, path: file, type }) => ({
    ...item,
    files: [{ path: file, type }],
  })),
};

const written = [
  write(path.join(ROOT, "registry.json"), registry),
  write(path.join(OUT, "registry.json"), registry),
  ...items.map(({ content, item, path: file, type }) =>
    write(path.join(OUT, `${item.name}.json`), {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      ...item,
      files: [{ path: file, content, type }],
    })
  ),
];
execFileSync("pnpm", ["exec", "oxfmt", ...written], { stdio: "inherit" });
console.log(`Built ${items.length} registry items`);
