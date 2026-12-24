import { readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

export const FORMATS = [
  "svg",
  "vanilla",
  "react",
  "react-ts",
  "react-native",
  "react-native-ts",
  "solid",
  "solid-ts",
  "preact",
  "preact-ts",
  "vue",
  "svelte",
  "angular",
  "astro",
  "hono",
] as const;
export const STYLES = [
  "outline",
  "solid",
  "duostroke",
  "duosolid",
  "contrast",
  "glass",
] as const;
export const VARIANTS = ["standard", "sharp"] as const;
export const ANIMATIONS = ["css", "motion"] as const;
export const STATES = ["idle", "waiting", "working", "failed", "done"] as const;

export type Format = (typeof FORMATS)[number];
export type Style = (typeof STYLES)[number];
export type Variant = (typeof VARIANTS)[number];
export type Animation = (typeof ANIMATIONS)[number];

export const PROJECT_FILE = "heroicons-animated.json";

/** `heroicons-animated.json`: the defaults `add` uses in this project. */
export type ProjectConfig = {
  format: Format;
  dir: string;
  style: Style[];
  variant: Variant;
  animation: Animation;
  sound: boolean;
};

export type PackageJson = {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
};

export type Detection = {
  format: Format;
  /** What gave the framework away, for `init` to say. */
  reason: string;
};

/**
 * Framework rules, first match wins. Meta-frameworks and the frameworks that
 * ship alongside React (React Native, Astro with its React integration,
 * Preact's compat layer) come before plain React so they are not mistaken
 * for it.
 */
const RULES: { packages: string[]; format: Format; typed?: Format }[] = [
  {
    format: "react-native",
    packages: ["react-native", "expo"],
    typed: "react-native-ts",
  },
  { format: "angular", packages: ["@angular/core"] },
  { format: "astro", packages: ["astro"] },
  { format: "svelte", packages: ["svelte", "@sveltejs/kit"] },
  { format: "vue", packages: ["vue", "nuxt"] },
  { format: "solid", packages: ["solid-js"], typed: "solid-ts" },
  { format: "preact", packages: ["preact"], typed: "preact-ts" },
  { format: "react", packages: ["next", "react"], typed: "react-ts" },
  { format: "hono", packages: ["hono"] },
];

export const detectFormat = (
  pkg: PackageJson | null,
  typescript: boolean
): Detection => {
  const deps = {
    ...pkg?.peerDependencies,
    ...pkg?.devDependencies,
    ...pkg?.dependencies,
  };
  for (const rule of RULES) {
    const found = rule.packages.find((name) => name in deps);
    if (found) {
      const format = typescript && rule.typed ? rule.typed : rule.format;
      return {
        format,
        reason: `${found} in package.json${format === rule.typed ? " and a tsconfig.json" : ""}`,
      };
    }
  }
  return {
    format: "vanilla",
    reason: pkg ? "no known framework in package.json" : "no package.json",
  };
};

export const pathExists = async (target: string) => {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
};

export const readPackageJson = async (
  cwd: string
): Promise<PackageJson | null> => {
  try {
    return JSON.parse(
      await readFile(path.join(cwd, "package.json"), "utf-8")
    ) as PackageJson;
  } catch {
    return null;
  }
};

export const detectProject = async (cwd: string) =>
  detectFormat(
    await readPackageJson(cwd),
    await pathExists(path.join(cwd, "tsconfig.json"))
  );

/**
 * Where icons go by default: SVG files are static assets for `public/`,
 * components live with the project's other components.
 */
export const defaultDir = async (cwd: string, format: Format) => {
  if (format === "svg") {
    return "public/icons";
  }
  return (await pathExists(path.join(cwd, "src")))
    ? "src/components/icons"
    : "components/icons";
};

const oneOf = <T extends string>(
  values: readonly T[],
  value: unknown,
  what: string
): T => {
  if (
    typeof value === "string" &&
    (values as readonly string[]).includes(value)
  ) {
    return value as T;
  }
  throw new Error(
    `Unknown ${what} "${String(value)}". Use one of: ${values.join(", ")}.`
  );
};

export const parseFormat = (value: unknown) => oneOf(FORMATS, value, "format");
export const parseVariant = (value: unknown) =>
  oneOf(VARIANTS, value, "variant");
export const parseAnimation = (value: unknown) =>
  oneOf(ANIMATIONS, value, "animation");

export const parseState = (value: unknown) => oneOf(STATES, value, "state");

/** Styles from `outline,solid`, an array, or a mix of both. */
export const parseStyles = (value: unknown): Style[] => {
  const list = (Array.isArray(value) ? value : [value])
    .flatMap((item) => String(item).split(","))
    .map((item) => item.trim())
    .filter(Boolean);
  if (list.length === 0) {
    throw new Error(`Give at least one style: ${STYLES.join(", ")}.`);
  }
  return [...new Set(list.map((item) => oneOf(STYLES, item, "style")))];
};

/** The project's `heroicons-animated.json`, or null when it has none. */
export const readProjectConfig = async (
  cwd: string
): Promise<Partial<ProjectConfig> | null> => {
  const file = path.join(cwd, PROJECT_FILE);
  let text: string;
  try {
    text = await readFile(file, "utf-8");
  } catch {
    return null;
  }
  try {
    const raw = JSON.parse(text) as Record<string, unknown>;
    return {
      ...(raw.format === undefined ? {} : { format: parseFormat(raw.format) }),
      ...(typeof raw.dir === "string" ? { dir: raw.dir } : {}),
      ...(raw.style === undefined ? {} : { style: parseStyles(raw.style) }),
      ...(raw.variant === undefined
        ? {}
        : { variant: parseVariant(raw.variant) }),
      ...(raw.animation === undefined
        ? {}
        : { animation: parseAnimation(raw.animation) }),
      ...(typeof raw.sound === "boolean" ? { sound: raw.sound } : {}),
    };
  } catch (error) {
    throw new Error(
      `${PROJECT_FILE}: ${error instanceof Error ? error.message : String(error)}`,
      { cause: error }
    );
  }
};

export const writeProjectConfig = (cwd: string, config: ProjectConfig) =>
  writeFile(
    path.join(cwd, PROJECT_FILE),
    `${JSON.stringify(config, null, 2)}\n`
  );

/** The install command for the package manager whose lockfile is here. */
export const installCommand = async (cwd: string, packages: string[]) => {
  const managers: [lockfile: string, command: string][] = [
    ["pnpm-lock.yaml", "pnpm add"],
    ["bun.lock", "bun add"],
    ["bun.lockb", "bun add"],
    ["yarn.lock", "yarn add"],
  ];
  const found = await Promise.all(
    managers.map(([lockfile]) => pathExists(path.join(cwd, lockfile)))
  );
  const command = managers.find((_, index) => found[index])?.[1];
  return `${command ?? "npm install"} ${packages.join(" ")}`;
};
