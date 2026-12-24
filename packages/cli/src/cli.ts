#!/usr/bin/env node
import path from "node:path";

import { addIcons, describeAdd, resolveSettings } from "./add.js";
import { ApiError, createClient, explainError } from "./api.js";
import type { Client } from "./api.js";
import { helpText, parseCommand, UsageError } from "./args.js";
import type { CommandName, Values } from "./args.js";
import {
  apiBase,
  configPath,
  KEY_ENV,
  readConfig,
  removeKey,
  resolveKey,
  writeConfig,
} from "./config.js";
import { serveStdio } from "./mcp.js";
import {
  detectProject,
  PROJECT_FILE,
  pathExists,
  writeProjectConfig,
} from "./project.js";
import { promptSecret } from "./prompt.js";
import {
  DEFAULT_SKILL_AGENT,
  installSkill,
  isSkillAgent,
  SKILL_AGENTS,
} from "./skill.js";
import { VERSION } from "./version.js";

const { env } = process;
const out = (line = "") => process.stdout.write(`${line}\n`);
const err = (line: string) => process.stderr.write(`${line}\n`);
const json = (value: unknown) => out(JSON.stringify(value, null, 2));

const string = (values: Values, name: string) => {
  const value = values[name];
  return typeof value === "string" ? value : undefined;
};

const iconFlags = (values: Values) => ({
  animation: string(values, "animation"),
  dir: string(values, "dir"),
  format: string(values, "format"),
  overwrite: values.overwrite === true,
  sound: values.sound === true,
  state: string(values, "state"),
  style: string(values, "style"),
  variant: string(values, "variant"),
});

const client = async (): Promise<Client> => {
  const found = await resolveKey(env, configPath(env));
  return createClient({ base: apiBase(env), key: found?.key });
};

const member = (number: number) => `#${String(number).padStart(4, "0")}`;

type Run = (positionals: string[], values: Values) => Promise<number>;

const login: Run = async ([given]) => {
  const key = (given ?? (await promptSecret("Pro licence key: "))).trim();
  if (!key) {
    err(
      "No key given. Find yours on https://www.heroicons-animated.com/account."
    );
    return 1;
  }
  let who;
  try {
    who = await createClient({ base: apiBase(env), key }).whoami();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      err(
        `${error.message} Check the key on https://www.heroicons-animated.com/account.`
      );
      return 1;
    }
    throw error;
  }
  const file = configPath(env);
  await writeConfig(file, { ...(await readConfig(file)), key });
  out(
    `Logged in as ${who.email}: Pro ${who.plan} plan, member ${member(who.number)}.`
  );
  out(`Saved the key to ${file}.`);
  const fromEnv = env[KEY_ENV]?.trim();
  if (fromEnv && fromEnv !== key) {
    err(`Note: ${KEY_ENV} is set and takes precedence over the saved key.`);
  }
  return 0;
};

const logout: Run = async () => {
  const file = configPath(env);
  out(
    (await removeKey(file))
      ? `Removed the key from ${file}.`
      : "No saved key to remove."
  );
  if (env[KEY_ENV]?.trim()) {
    err(`${KEY_ENV} is still set: unset it to stop using that key.`);
  }
  return 0;
};

const whoami: Run = async (_, values) => {
  const file = configPath(env);
  const found = await resolveKey(env, file);
  const from = found?.source === "env" ? KEY_ENV : file;
  if (!found) {
    if (values.json) {
      json({ source: null, tier: "free" });
    } else {
      out("Not logged in: free icons only (the Heroicons, outline and solid).");
      out("Run `npx heroicons-animated login` to use Pro.");
    }
    return 1;
  }
  try {
    const who = await createClient({
      base: apiBase(env),
      key: found.key,
    }).whoami();
    if (values.json) {
      json({ ...who, from, source: found.source, tier: "pro" });
    } else {
      out(`Heroicons Animated Pro, ${who.plan} plan`);
      out(`Member ${member(who.number)}, ${who.email}`);
      out(`Key from ${from}`);
    }
    return 0;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      err(`The key from ${from} was refused: ${error.message}`);
      err("Run `npx heroicons-animated login` with an active key.");
      return 1;
    }
    throw error;
  }
};

const search: Run = async (words, values) => {
  const limitText = string(values, "limit");
  const limit = limitText === undefined ? 25 : Number(limitText);
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw new UsageError("--limit must be a whole number from 1 to 100.");
  }
  const api = await client();
  const result = await api.searchIcons({
    category: string(values, "category"),
    limit,
    q: words.join(" "),
  });
  if (values.json) {
    json(result);
    return 0;
  }
  if (result.icons.length === 0) {
    out("No icons found. Try fewer or other words, or `categories`.");
    return 0;
  }
  const width = Math.max(...result.icons.map((icon) => icon.name.length));
  const category = Math.max(
    ...result.icons.map((icon) => icon.category.length)
  );
  for (const icon of result.icons) {
    out(
      `${icon.name.padEnd(width)}  ${icon.category.padEnd(category)}  ${icon.free ? "free" : "Pro"}`
    );
  }
  if (result.total > result.icons.length) {
    out();
    out(`${result.icons.length} of ${result.total}; use --limit for more.`);
  }
  return 0;
};

const categories: Run = async (_, values) => {
  const api = await client();
  const result = await api.categories();
  if (values.json) {
    json(result);
    return 0;
  }
  const width = Math.max(...result.categories.map((item) => item.id.length));
  for (const item of result.categories) {
    out(`${item.id.padEnd(width)}  ${item.label} (${item.count})`);
  }
  return 0;
};

const init: Run = async (_, values) => {
  const cwd = process.cwd();
  if (!values.overwrite && (await pathExists(path.join(cwd, PROJECT_FILE)))) {
    err(`${PROJECT_FILE} already exists. Pass --overwrite to replace it.`);
    return 1;
  }
  const flags = iconFlags(values);
  const detection =
    flags.format === undefined ? await detectProject(cwd) : null;
  // A fresh start: an existing file being replaced does not seed the new one.
  const settings = await resolveSettings(
    cwd,
    { ...flags, format: flags.format ?? detection?.format },
    null
  );
  await writeProjectConfig(cwd, settings);
  if (detection) {
    out(`Detected ${detection.format} (${detection.reason}).`);
  }
  out(`Wrote ${PROJECT_FILE}: ${settings.format} icons in ${settings.dir}.`);
  out("Add icons with `npx heroicons-animated add <names...>`.");
  return 0;
};

const add: Run = async (names, values) => {
  const result = await addIcons({
    client: await client(),
    cwd: process.cwd(),
    flags: iconFlags(values),
    names,
  });
  if (values.json) {
    json(result);
  } else {
    const summary = describeAdd(result, "pass --overwrite to replace it");
    if (summary) {
      out(summary);
    }
  }
  return result.failed.length > 0 ? 1 : 0;
};

const skill: Run = async (_, values) => {
  const agent = string(values, "agent") ?? DEFAULT_SKILL_AGENT;
  if (!isSkillAgent(agent)) {
    throw new UsageError(
      `--agent must be one of ${Object.keys(SKILL_AGENTS).join(", ")}.`
    );
  }
  const api = await client();
  if (!api.authenticated) {
    err(
      "The icon-design skill comes with Pro. Run `npx heroicons-animated login` or set HEROICONS_ANIMATED_KEY first."
    );
    return 1;
  }
  const cwd = process.cwd();
  const result = await installSkill(
    await api.skill(),
    path.resolve(cwd, string(values, "dir") ?? SKILL_AGENTS[agent])
  );
  if (values.json) {
    json(result);
    return 0;
  }
  out(
    `${result.updated ? "Updated" : "Installed"} the ${result.name} skill (${result.version}, ${result.files} files) in ${path.relative(cwd, result.dir) || "."}.`
  );
  out(
    "Ask your agent for a custom icon that matches heroicons-animated; run this again to update the skill."
  );
  return 0;
};

const mcp: Run = async () => {
  await serveStdio({
    context: { client: await client(), cwd: process.cwd(), version: VERSION },
  });
  return 0;
};

const RUN: Record<CommandName, Run> = {
  add,
  categories,
  init,
  login,
  logout,
  mcp,
  search,
  skill,
  whoami,
};

const main = async (argv: string[]) => {
  try {
    const parsed = parseCommand(argv);
    if (parsed.kind === "help") {
      out(helpText(parsed.command));
      return 0;
    }
    if (parsed.kind === "version") {
      out(VERSION);
      return 0;
    }
    return await RUN[parsed.command](parsed.positionals, parsed.values);
  } catch (error) {
    if (error instanceof UsageError) {
      err(`${error.message}\nRun \`heroicons-animated --help\` for usage.`);
      return 2;
    }
    err(explainError(error));
    return 1;
  }
};

process.exitCode = await main(process.argv.slice(2));
