import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type { Client, IconFile } from "./api.js";
import { explainError } from "./api.js";
import { barrelFile, exportedName, importPath, mergeBarrel } from "./barrel.js";
import type { BarrelEntry } from "./barrel.js";
import type { ProjectConfig, Style } from "./project.js";
import {
  defaultDir,
  detectProject,
  installCommand,
  parseAnimation,
  parseFormat,
  parseState,
  parseStyles,
  parseVariant,
  pathExists,
  readPackageJson,
  readProjectConfig,
} from "./project.js";

/** Per-run overrides, from CLI flags or the MCP tool's arguments. */
export type AddFlags = {
  format?: string;
  dir?: string;
  style?: string | string[];
  variant?: string;
  animation?: string;
  sound?: boolean;
  /** For icons with states: which one an SVG shows, or a component starts in. */
  state?: string;
  overwrite?: boolean;
};

export type AddFailure = { name: string; style: Style; message: string };

export type AddResult = {
  settings: ProjectConfig;
  /** Paths relative to the project, as written. */
  written: string[];
  /** Files already there, left alone without `overwrite`. */
  skipped: string[];
  failed: AddFailure[];
  /** The barrel, when this run changed it. */
  barrel: string | null;
  /** Every package the icons import. */
  dependencies: string[];
  /** How to install the ones package.json lacks, or null when none are. */
  install: string | null;
};

// Enough requests in flight to fetch a dozen icons quickly without
// hammering the API when someone adds a hundred.
const CONCURRENCY = 6;

/**
 * Settings for a run: flags win over `heroicons-animated.json`, which wins
 * over what the project's package.json suggests. A format flag of the other
 * kind (SVG files versus components) also drops the configured directory, as
 * SVG assets and components do not share one.
 */
const resolveLocation = async (
  cwd: string,
  flags: AddFlags,
  project: Partial<ProjectConfig> | null
) => {
  let format = project?.format;
  if (flags.format !== undefined) {
    format = parseFormat(flags.format);
  } else if (format === undefined) {
    const { format: detected } = await detectProject(cwd);
    format = detected;
  }
  const sameKind =
    project?.format !== undefined &&
    (project.format === "svg") === (format === "svg");
  const dir =
    flags.dir ??
    (sameKind ? project?.dir : undefined) ??
    (await defaultDir(cwd, format));
  return { dir, format };
};

export const resolveSettings = async (
  cwd: string,
  flags: AddFlags,
  project: Partial<ProjectConfig> | null
): Promise<ProjectConfig> => {
  const { dir, format } = await resolveLocation(cwd, flags, project);
  return {
    animation:
      flags.animation === undefined
        ? (project?.animation ?? "css")
        : parseAnimation(flags.animation),
    dir,
    format,
    sound: flags.sound || (project?.sound ?? false),
    style:
      flags.style === undefined
        ? (project?.style ?? ["outline"])
        : parseStyles(flags.style),
    variant:
      flags.variant === undefined
        ? (project?.variant ?? "standard")
        : parseVariant(flags.variant),
  };
};

const mapLimit = async <T, R>(
  items: T[],
  limit: number,
  run: (item: T) => Promise<R>
) => {
  const results: R[] = [];
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next;
      next += 1;
      // oxlint-disable-next-line no-await-in-loop -- each worker takes the next item when its last one is done: that is the concurrency limit.
      results[index] = await run(items[index] as T);
    }
  };
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker)
  );
  return results;
};

/**
 * Fetches each icon in each style and writes it into the project, keeping
 * the barrel in step. Shared by `add` and the MCP server's `add_icons`.
 */
export const addIcons = async ({
  names,
  flags,
  cwd,
  client,
}: {
  names: string[];
  flags: AddFlags;
  cwd: string;
  client: Client;
}): Promise<AddResult> => {
  const settings = await resolveSettings(
    cwd,
    flags,
    await readProjectConfig(cwd)
  );
  const state = flags.state === undefined ? undefined : parseState(flags.state);
  const unique = [...new Set(names.map((name) => name.trim()).filter(Boolean))];
  const jobs = unique.flatMap((name) =>
    settings.style.map((style) => ({ name, style }))
  );
  const fetched = await mapLimit(jobs, CONCURRENCY, async (job) => {
    try {
      const file = await client.icon(job.name, {
        animation: settings.animation,
        format: settings.format,
        sound: settings.sound,
        state,
        style: job.style,
        variant: settings.variant,
      });
      return { ...job, file };
    } catch (error) {
      return {
        ...job,
        message: explainError(error, { ...job, variant: settings.variant }),
      };
    }
  });

  const dir = path.resolve(cwd, settings.dir);
  const result: AddResult = {
    barrel: null,
    dependencies: [],
    failed: [],
    install: null,
    settings,
    skipped: [],
    written: [],
  };
  const present: IconFile[] = [];
  for (const job of fetched) {
    if ("file" in job) {
      present.push(job.file);
    } else {
      result.failed.push(job);
    }
  }
  if (present.length > 0) {
    await mkdir(dir, { recursive: true });
  }
  // Results keep the order icons were asked for, so the report does too.
  const outcomes = await Promise.all(
    present.map(async (file) => {
      // The filename comes from the server; only its last segment is used,
      // so a file can never land outside the icon directory.
      const target = path.join(dir, path.basename(file.filename));
      const shown = path.relative(cwd, target);
      if (!flags.overwrite && (await pathExists(target))) {
        return { shown, written: false };
      }
      await writeFile(target, file.code);
      return { shown, written: true };
    })
  );
  for (const { shown, written } of outcomes) {
    (written ? result.written : result.skipped).push(shown);
  }

  const barrel = barrelFile(settings.format);
  if (barrel && present.length > 0) {
    const target = path.join(dir, barrel);
    const before = await readFile(target, "utf-8").catch(() => "");
    const entries: BarrelEntry[] = present.map((file) => ({
      from: importPath(path.basename(file.filename), settings.format),
      name: exportedName(file.code, file.component),
    }));
    const after = mergeBarrel(before, entries);
    if (after !== before) {
      await writeFile(target, after);
      result.barrel = path.relative(cwd, target);
    }
  }

  result.dependencies = [
    ...new Set(present.flatMap((file) => file.dependencies)),
  ];
  // oxlint-disable-next-line unicorn/no-array-sort -- toSorted needs Node 20 and this CLI supports 18; the array is a fresh copy.
  result.dependencies.sort();
  const pkg = await readPackageJson(cwd);
  const installed = { ...pkg?.devDependencies, ...pkg?.dependencies };
  const missing = result.dependencies.filter((name) => !(name in installed));
  if (missing.length > 0) {
    result.install = await installCommand(cwd, missing);
  }
  return result;
};

/** The run, one line per file, for a terminal or an agent to read. */
export const describeAdd = (result: AddResult, overwriteHint: string) => {
  const lines = [
    ...result.written.map((file) => `Wrote ${file}`),
    ...result.skipped.map(
      (file) => `Skipped ${file}: it already exists (${overwriteHint}).`
    ),
    ...(result.barrel ? [`Updated ${result.barrel}`] : []),
    // An unknown name fails once per style with the same message: say it once.
    ...[...new Set(result.failed.map(({ message }) => message))].map(
      (message) => `Failed: ${message}`
    ),
  ];
  if (result.install) {
    lines.push(`Install the icons' dependencies: ${result.install}`);
  }
  return lines.join("\n");
};
