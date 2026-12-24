import { chmod, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

import { DEFAULT_API } from "./api.js";

export const KEY_ENV = "HEROICONS_ANIMATED_KEY";
export const API_ENV = "HEROICONS_ANIMATED_API";

export type Env = Record<string, string | undefined>;

export type Config = { key?: string };

export type KeySource = {
  key: string;
  /** Where the key came from: the environment wins over the saved config. */
  source: "env" | "config";
};

/**
 * `$XDG_CONFIG_HOME/heroicons-animated/config.json`, falling back to
 * `~/.config`. The XDG spec says to ignore a relative `XDG_CONFIG_HOME`.
 */
export const configPath = (env: Env = process.env, home = homedir()) => {
  const xdg = env.XDG_CONFIG_HOME;
  const base = xdg && path.isAbsolute(xdg) ? xdg : path.join(home, ".config");
  return path.join(base, "heroicons-animated", "config.json");
};

export const readConfig = async (file: string): Promise<Config> => {
  let text: string;
  try {
    text = await readFile(file, "utf-8");
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return {};
    }
    throw error;
  }
  try {
    const config = JSON.parse(text) as unknown;
    if (config && typeof config === "object" && !Array.isArray(config)) {
      return config as Config;
    }
  } catch {
    // Reported below, with the path, like any other shape we can't use.
  }
  throw new Error(
    `${file} is not valid JSON. Delete it or run \`npx heroicons-animated logout\` and log in again.`
  );
};

/**
 * Saves the config readable by its owner only, as it holds a licence key.
 * `writeFile`'s mode applies to new files alone, so an older, looser file is
 * tightened with chmod as well.
 */
export const writeConfig = async (file: string, config: Config) => {
  await mkdir(path.dirname(file), { mode: 0o700, recursive: true });
  await writeFile(file, `${JSON.stringify(config, null, 2)}\n`, {
    mode: 0o600,
  });
  await chmod(file, 0o600);
};

/** Removes the saved key; returns whether there was one. */
export const removeKey = async (file: string) => {
  const { key, ...rest } = await readConfig(file);
  if (!key) {
    return false;
  }
  await (Object.keys(rest).length === 0
    ? rm(file, { force: true })
    : writeConfig(file, rest));
  return true;
};

export const resolveKey = async (
  env: Env,
  file: string
): Promise<KeySource | null> => {
  const fromEnv = env[KEY_ENV]?.trim();
  if (fromEnv) {
    return { key: fromEnv, source: "env" };
  }
  const { key } = await readConfig(file);
  return typeof key === "string" && key.trim()
    ? { key: key.trim(), source: "config" }
    : null;
};

export const apiBase = (env: Env) =>
  (env[API_ENV]?.trim() || DEFAULT_API).replace(/\/+$/u, "");
