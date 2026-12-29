import { parseArgs } from "node:util";

import { ANIMATIONS, FORMATS, STATES, STYLES } from "./project.js";
import { DEFAULT_SKILL_AGENT, SKILL_AGENTS } from "./skill.js";

type OptionSpec = {
  type: "string" | "boolean";
  short?: string;
  /** The value's placeholder in help, for string options. */
  value?: string;
  description: string;
};

type CommandSpec = {
  usage: string;
  summary: string;
  details?: string;
  options: Record<string, OptionSpec>;
  positionals: { min: number; max: number };
};

const JSON_OPTION: OptionSpec = {
  description: "Print JSON instead of text.",
  type: "boolean",
};

const ICON_OPTIONS: Record<string, OptionSpec> = {
  animation: {
    description: `How the icon animates: ${ANIMATIONS.join(" or ")}. Motion needs the motion package.`,
    type: "string",
    value: "name",
  },
  dir: {
    description:
      "Where to write icons, relative to the project (default src/components/icons, components/icons without src/, public/icons for svg).",
    short: "d",
    type: "string",
    value: "path",
  },
  format: {
    description: `File format (default detected from package.json): ${FORMATS.join(", ")}.`,
    short: "f",
    type: "string",
    value: "id",
  },
  sound: {
    description: "Include the icon's sound (Pro).",
    type: "boolean",
  },
  style: {
    description: `Comma-separated styles (default outline): ${STYLES.join(", ")}.`,
    short: "s",
    type: "string",
    value: "a,b",
  },
  variant: {
    description: "Corners: standard (default) or sharp.",
    type: "string",
    value: "name",
  },
};

export const COMMANDS = {
  add: {
    details:
      "Each icon is written once per style. Existing files are left alone unless you pass --overwrite. React, Preact, Solid and vanilla icons are also exported from an index file in the same directory.",
    options: {
      ...ICON_OPTIONS,
      json: JSON_OPTION,
      overwrite: {
        description: "Replace files that already exist.",
        type: "boolean",
      },
      state: {
        description: `For icons with states: the one an SVG shows, or a component that takes a state starts in: ${STATES.join(", ")}.`,
        type: "string",
        value: "name",
      },
    },
    positionals: { max: Number.POSITIVE_INFINITY, min: 1 },
    summary: "Add icons to your project",
    usage: "add <names...>",
  },
  categories: {
    options: { json: JSON_OPTION },
    positionals: { max: 0, min: 0 },
    summary: "List icon categories",
    usage: "categories",
  },
  init: {
    details:
      "Detects your framework from package.json (and tsconfig.json for TypeScript) and saves the defaults `add` uses to heroicons-animated.json.",
    options: {
      ...ICON_OPTIONS,
      overwrite: {
        description: "Replace an existing heroicons-animated.json.",
        type: "boolean",
      },
    },
    positionals: { max: 0, min: 0 },
    summary: "Save this project's icon defaults",
    usage: "init",
  },
  login: {
    details:
      "The key is checked with the server, then saved to ~/.config/heroicons-animated/config.json, readable by you alone. Without a key argument it asks for one (or reads it from stdin). HEROICONS_ANIMATED_KEY, when set, takes precedence over the saved key.",
    options: {},
    positionals: { max: 1, min: 0 },
    summary: "Save your Pro licence key",
    usage: "login [key]",
  },
  logout: {
    options: {},
    positionals: { max: 0, min: 0 },
    summary: "Remove the saved licence key",
    usage: "logout",
  },
  mcp: {
    details:
      "Speaks MCP over stdio for AI agents: search_icons, list_categories, get_icon, get_icon_svg, and add_icons, which writes icons into the current project. Uses the same key as the other commands.",
    options: {},
    positionals: { max: 0, min: 0 },
    summary: "Run the MCP server on stdio",
    usage: "mcp",
  },
  search: {
    options: {
      category: {
        description: "Only icons in this category (see `categories`).",
        short: "c",
        type: "string",
        value: "id",
      },
      json: JSON_OPTION,
      limit: {
        description: "How many results to show, up to 100 (default 25).",
        short: "l",
        type: "string",
        value: "n",
      },
    },
    positionals: { max: Number.POSITIVE_INFINITY, min: 1 },
    summary: "Search icons by name and keyword",
    usage: "search <words...>",
  },
  skill: {
    details: `Fetches heroicons-animated-icon-design, the agent skill for drawing custom icons that match heroicons-animated, with motion and sound, and writes it into the project's skills directory for your agent. Run it again to update: the earlier copy is replaced. Needs Pro: uses the key from \`login\` or HEROICONS_ANIMATED_KEY.`,
    options: {
      agent: {
        description: `Which agent's skills directory to use (default ${DEFAULT_SKILL_AGENT}): ${Object.entries(
          SKILL_AGENTS
        )
          .map(([agent, dir]) => `${agent} (${dir})`)
          .join(", ")}.`,
        short: "a",
        type: "string",
        value: "name",
      },
      dir: {
        description:
          "The skills directory to write into instead, relative to the project; the skill gets its own folder in it.",
        short: "d",
        type: "string",
        value: "path",
      },
      json: JSON_OPTION,
    },
    positionals: { max: 0, min: 0 },
    summary: "Install or update the icon-design agent skill (Pro)",
    usage: "skill",
  },
  whoami: {
    options: { json: JSON_OPTION },
    positionals: { max: 0, min: 0 },
    summary: "Show your plan and where your key comes from",
    usage: "whoami",
  },
} satisfies Record<string, CommandSpec>;

export type CommandName = keyof typeof COMMANDS;

export type Values = Record<string, string | boolean | undefined>;

export type Parsed =
  | { kind: "help"; command?: CommandName }
  | { kind: "version" }
  | {
      kind: "run";
      command: CommandName;
      positionals: string[];
      values: Values;
    };

/** A mistake in the command line: printed with a pointer to the help. */
export class UsageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UsageError";
  }
}

const isCommand = (name: string): name is CommandName =>
  Object.hasOwn(COMMANDS, name);

export const parseCommand = (argv: string[]): Parsed => {
  const [first, ...rest] = argv;
  if (first === undefined || first === "--help" || first === "-h") {
    return { kind: "help" };
  }
  if (first === "--version" || first === "-v") {
    return { kind: "version" };
  }
  if (first === "help") {
    const [topic] = rest;
    if (topic !== undefined && !isCommand(topic)) {
      throw new UsageError(`Unknown command "${topic}".`);
    }
    return topic === undefined
      ? { kind: "help" }
      : { command: topic, kind: "help" };
  }
  if (!isCommand(first)) {
    throw new UsageError(`Unknown command "${first}".`);
  }
  const spec: CommandSpec = COMMANDS[first];
  let parsed: { values: Values; positionals: string[] };
  try {
    parsed = parseArgs({
      allowPositionals: true,
      args: rest,
      options: {
        ...Object.fromEntries(
          Object.entries(spec.options).map(([name, { type, short }]) => [
            name,
            short ? { short, type } : { type },
          ])
        ),
        help: { short: "h", type: "boolean" },
      },
      strict: true,
    });
  } catch (error) {
    throw new UsageError(
      error instanceof Error ? error.message : String(error)
    );
  }
  if (parsed.values.help) {
    return { command: first, kind: "help" };
  }
  const count = parsed.positionals.length;
  if (count < spec.positionals.min) {
    throw new UsageError(`Missing arguments: heroicons-animated ${spec.usage}`);
  }
  if (count > spec.positionals.max) {
    throw new UsageError(
      `Unexpected argument "${parsed.positionals[spec.positionals.max]}".`
    );
  }
  return {
    command: first,
    kind: "run",
    positionals: parsed.positionals,
    // parseArgs returns a prototype-less object; a plain one prints and
    // compares like any other.
    values: { ...parsed.values },
  };
};

const optionLines = (options: Record<string, OptionSpec>) => {
  const rows = [
    ...Object.entries(options).map(([name, option]) => [
      `${option.short ? `-${option.short}, ` : "    "}--${name}${option.value ? ` <${option.value}>` : ""}`,
      option.description,
    ]),
    ["-h, --help", "Show this help."],
  ];
  const width = Math.max(...rows.map(([flag]) => flag?.length ?? 0));
  return rows.map(([flag = "", text]) => `  ${flag.padEnd(width)}  ${text}`);
};

export const helpText = (command?: CommandName) => {
  if (command) {
    const spec: CommandSpec = COMMANDS[command];
    return [
      `Usage: heroicons-animated ${spec.usage}${Object.keys(spec.options).length > 0 ? " [options]" : ""}`,
      "",
      `${spec.summary}.${spec.details ? ` ${spec.details}` : ""}`,
      "",
      "Options:",
      ...optionLines(spec.options),
      "",
    ].join("\n");
  }
  // Listed in the order a new user meets them, not alphabetically.
  const names: CommandName[] = [
    "login",
    "logout",
    "whoami",
    "search",
    "categories",
    "init",
    "add",
    "skill",
    "mcp",
  ];
  const width = Math.max(...names.map((name) => COMMANDS[name].usage.length));
  return [
    "Usage: heroicons-animated <command> [options]",
    "",
    "Animated Heroicons, free and Pro, from the terminal.",
    "",
    "Commands:",
    ...names.map(
      (name) =>
        `  ${COMMANDS[name].usage.padEnd(width)}  ${COMMANDS[name].summary}`
    ),
    "",
    "Run `heroicons-animated <command> --help` for a command's options.",
    "",
    "Environment:",
    "  HEROICONS_ANIMATED_KEY  Pro licence key (takes precedence over `login`)",
    "  HEROICONS_ANIMATED_API  API base URL (default https://www.heroicons-animated.com)",
    "",
  ].join("\n");
};
