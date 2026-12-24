import { createInterface } from "node:readline";
import type { Readable, Writable } from "node:stream";

import { addIcons, describeAdd } from "./add.js";
import type { Client } from "./api.js";
import { explainError } from "./api.js";
import { ANIMATIONS, FORMATS, STATES, STYLES, VARIANTS } from "./project.js";

export type McpContext = {
  client: Client;
  /** The project `add_icons` writes into. */
  cwd: string;
  version: string;
};

type Id = string | number | null;

type Response =
  | { jsonrpc: "2.0"; id: Id; result: unknown }
  | { jsonrpc: "2.0"; id: Id; error: { code: number; message: string } };

type ToolResult = {
  content: { type: "text"; text: string }[];
  isError?: boolean;
};

// Newest first: the first is offered to clients asking for one we lack.
const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];

const PARSE_ERROR = -32_700;
const INVALID_REQUEST = -32_600;
const METHOD_NOT_FOUND = -32_601;
const INVALID_PARAMS = -32_602;
const INTERNAL_ERROR = -32_603;

class RpcError extends Error {
  readonly code: number;

  constructor(code: number, message: string) {
    super(message);
    this.name = "RpcError";
    this.code = code;
  }
}

const ICON_PROPERTIES = {
  animation: {
    description:
      "css (default, no dependencies) or motion (needs the motion package).",
    enum: [...ANIMATIONS],
    type: "string",
  },
  format: {
    description: "File format to generate.",
    enum: [...FORMATS],
    type: "string",
  },
  sound: {
    description: "Include the icon's sound (Pro).",
    type: "boolean",
  },
  state: {
    description:
      "For icons with states, such as wrench: any but idle gives an SVG of that state, or a component that takes a state and starts in it.",
    enum: [...STATES],
    type: "string",
  },
  style: {
    description:
      "outline and solid are free for the core Heroicons; the rest are Pro.",
    enum: [...STYLES],
    type: "string",
  },
  variant: {
    description: "Corners: standard or sharp (Pro).",
    enum: [...VARIANTS],
    type: "string",
  },
};

export const TOOLS = [
  {
    description:
      "Search the 2,740 animated Heroicons by name and keyword. Returns names, categories, keywords and whether each icon is free.",
    inputSchema: {
      properties: {
        category: {
          description: "Only icons in this category id (see list_categories).",
          type: "string",
        },
        limit: {
          description: "Results to return, 1 to 100 (default 25).",
          type: "number",
        },
        query: { description: "Words to search for.", type: "string" },
      },
      required: ["query"],
      type: "object",
    },
    name: "search_icons",
  },
  {
    description: "List the icon categories with how many icons each holds.",
    inputSchema: { properties: {}, type: "object" },
    name: "list_categories",
  },
  {
    description:
      "Get one icon's source in a format (default svg): the file's code, its filename and the packages it imports.",
    inputSchema: {
      properties: {
        name: { description: "Icon name, e.g. beaker.", type: "string" },
        ...ICON_PROPERTIES,
      },
      required: ["name"],
      type: "object",
    },
    name: "get_icon",
  },
  {
    description: "Get one icon as animated SVG markup.",
    inputSchema: {
      properties: {
        name: { description: "Icon name, e.g. beaker.", type: "string" },
        state: ICON_PROPERTIES.state,
        style: ICON_PROPERTIES.style,
        variant: ICON_PROPERTIES.variant,
      },
      required: ["name"],
      type: "object",
    },
    name: "get_icon_svg",
  },
  {
    description:
      "Write icons into the current project as files, using its heroicons-animated.json (or the framework detected from package.json) for anything not given. Existing files are kept unless overwrite is true. Returns the files written and any packages to install.",
    inputSchema: {
      properties: {
        dir: {
          description: "Directory for the icons, relative to the project root.",
          type: "string",
        },
        names: {
          description: 'Icon names, e.g. ["beaker", "bolt"].',
          items: { type: "string" },
          type: "array",
        },
        overwrite: {
          description: "Replace files that already exist.",
          type: "boolean",
        },
        ...ICON_PROPERTIES,
        style: {
          description:
            "One style or several; outline and solid are free for the core Heroicons.",
          oneOf: [
            ICON_PROPERTIES.style,
            { items: ICON_PROPERTIES.style, type: "array" },
          ],
        },
      },
      required: ["names"],
      type: "object",
    },
    name: "add_icons",
  },
];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isId = (value: unknown): value is Id =>
  value === null || typeof value === "string" || typeof value === "number";

const text = (value: string): ToolResult => ({
  content: [{ text: value, type: "text" }],
});

const optional = <T extends "string" | "number" | "boolean">(
  args: Record<string, unknown>,
  name: string,
  type: T
) => {
  const value = args[name];
  if (value === undefined || value === null) {
    return;
  }
  if (typeof value !== type) {
    throw new TypeError(`"${name}" must be a ${type}.`);
  }
  return value as T extends "string"
    ? string
    : T extends "number"
      ? number
      : boolean;
};

const required = (args: Record<string, unknown>, name: string) => {
  const value = optional(args, name, "string");
  if (!value) {
    throw new Error(`"${name}" is required.`);
  }
  return value;
};

const callTool = async (
  name: string,
  args: Record<string, unknown>,
  context: McpContext
): Promise<ToolResult> => {
  const { client } = context;
  switch (name) {
    case "search_icons": {
      const result = await client.searchIcons({
        category: optional(args, "category", "string"),
        limit: optional(args, "limit", "number"),
        q: required(args, "query"),
      });
      return text(JSON.stringify(result));
    }
    case "list_categories": {
      return text(JSON.stringify(await client.categories()));
    }
    case "get_icon": {
      const icon = required(args, "name");
      const style = optional(args, "style", "string");
      const variant = optional(args, "variant", "string");
      try {
        const file = await client.icon(icon, {
          animation: optional(args, "animation", "string"),
          format: optional(args, "format", "string"),
          sound: optional(args, "sound", "boolean"),
          state: optional(args, "state", "string"),
          style,
          variant,
        });
        const needs =
          file.dependencies.length > 0
            ? ` It imports ${file.dependencies.join(", ")}.`
            : "";
        return {
          content: [
            { text: file.code, type: "text" },
            {
              text: `Save as ${file.filename}; it exports ${file.component}.${needs}`,
              type: "text",
            },
          ],
        };
      } catch (error) {
        throw new Error(explainError(error, { name: icon, style, variant }), {
          cause: error,
        });
      }
    }
    case "get_icon_svg": {
      const icon = required(args, "name");
      const style = optional(args, "style", "string");
      const variant = optional(args, "variant", "string");
      try {
        const file = await client.icon(icon, {
          format: "svg",
          state: optional(args, "state", "string"),
          style,
          variant,
        });
        return text(file.code);
      } catch (error) {
        throw new Error(explainError(error, { name: icon, style, variant }), {
          cause: error,
        });
      }
    }
    case "add_icons": {
      const { names, style } = args;
      if (
        !Array.isArray(names) ||
        names.length === 0 ||
        !names.every((item) => typeof item === "string")
      ) {
        throw new Error('"names" must be a list of icon names.');
      }
      if (
        style !== undefined &&
        typeof style !== "string" &&
        !(
          Array.isArray(style) &&
          style.every((item) => typeof item === "string")
        )
      ) {
        throw new Error('"style" must be a style or a list of them.');
      }
      // Settings that make no sense (an unknown format, say) throw before
      // any file is touched, and come back as a tool error to correct.
      const result = await addIcons({
        client,
        cwd: context.cwd,
        flags: {
          animation: optional(args, "animation", "string"),
          dir: optional(args, "dir", "string"),
          format: optional(args, "format", "string"),
          overwrite: optional(args, "overwrite", "boolean"),
          sound: optional(args, "sound", "boolean"),
          state: optional(args, "state", "string"),
          style: style as string | string[] | undefined,
          variant: optional(args, "variant", "string"),
        },
        names: names as string[],
      });
      const summary = describeAdd(result, "set overwrite to replace it");
      return {
        ...text(summary || "Nothing to do."),
        ...(result.written.length + result.skipped.length === 0
          ? { isError: true }
          : {}),
      };
    }
    default: {
      throw new RpcError(INVALID_PARAMS, `Unknown tool "${name}".`);
    }
  }
};

const dispatch = async (
  method: string,
  params: Record<string, unknown>,
  context: McpContext
): Promise<unknown> => {
  switch (method) {
    case "initialize": {
      const requested = params.protocolVersion;
      return {
        capabilities: { tools: { listChanged: false } },
        instructions:
          "Animated Heroicons: search with search_icons, then add_icons to write them into this project (it picks the project's framework), or get_icon for the code alone. Pro icons and styles need a licence key: `npx heroicons-animated login`.",
        protocolVersion:
          typeof requested === "string" && PROTOCOL_VERSIONS.includes(requested)
            ? requested
            : PROTOCOL_VERSIONS[0],
        serverInfo: { name: "heroicons-animated", version: context.version },
      };
    }
    case "ping": {
      return {};
    }
    case "tools/list": {
      return { tools: TOOLS };
    }
    case "tools/call": {
      const { name, arguments: args = {} } = params;
      if (typeof name !== "string") {
        throw new RpcError(INVALID_PARAMS, '"name" is required.');
      }
      if (!isRecord(args)) {
        throw new RpcError(INVALID_PARAMS, '"arguments" must be an object.');
      }
      try {
        return await callTool(name, args, context);
      } catch (error) {
        if (error instanceof RpcError) {
          throw error;
        }
        // Tool failures go back as results so the agent can read and act on
        // them; protocol errors are for malformed requests.
        return { ...text(explainError(error)), isError: true };
      }
    }
    default: {
      throw new RpcError(METHOD_NOT_FOUND, `Unknown method "${method}".`);
    }
  }
};

/**
 * Answers one JSON-RPC message; null for notifications, which get no reply.
 */
export const handleMessage = async (
  message: unknown,
  context: McpContext
): Promise<Response | null> => {
  if (
    !isRecord(message) ||
    message.jsonrpc !== "2.0" ||
    typeof message.method !== "string" ||
    ("id" in message && !isId(message.id))
  ) {
    return {
      error: { code: INVALID_REQUEST, message: "Not a JSON-RPC 2.0 request." },
      id: isRecord(message) && isId(message.id) ? message.id : null,
      jsonrpc: "2.0",
    };
  }
  const { method, params } = message;
  const notification = !("id" in message);
  const id = isId(message.id) ? message.id : null;
  try {
    const result = await dispatch(
      method,
      isRecord(params) ? params : {},
      context
    );
    return notification ? null : { id, jsonrpc: "2.0", result };
  } catch (error) {
    if (notification) {
      return null;
    }
    return {
      error:
        error instanceof RpcError
          ? { code: error.code, message: error.message }
          : {
              code: INTERNAL_ERROR,
              message: error instanceof Error ? error.message : String(error),
            },
      id,
      jsonrpc: "2.0",
    };
  }
};

/**
 * Serves MCP over stdio: one JSON-RPC message per line in, one per line out.
 * stdout carries nothing but protocol messages, so logs go to stderr.
 */
export const serveStdio = async ({
  context,
  input = process.stdin,
  output = process.stdout,
  log = (line: string) => process.stderr.write(`${line}\n`),
}: {
  context: McpContext;
  input?: Readable;
  output?: Writable;
  log?: (line: string) => void;
}) => {
  const pending = new Map<number, Promise<void>>();
  let next = 0;
  const send = (response: Response | null) => {
    if (response) {
      output.write(`${JSON.stringify(response)}\n`);
    }
  };
  // handleMessage answers every failure itself, so a task only settles.
  const answer = async (message: unknown, task: number) => {
    try {
      send(await handleMessage(message, context));
    } finally {
      pending.delete(task);
    }
  };
  log(`heroicons-animated MCP server ${context.version} on stdio`);
  for await (const line of createInterface({
    crlfDelay: Number.POSITIVE_INFINITY,
    input,
  })) {
    if (!line.trim()) {
      continue;
    }
    let message: unknown;
    try {
      message = JSON.parse(line);
    } catch {
      send({
        error: { code: PARSE_ERROR, message: "Invalid JSON." },
        id: null,
        jsonrpc: "2.0",
      });
      continue;
    }
    // Requests run side by side so a slow add_icons does not hold up a
    // ping; each answer carries its id, so their order does not matter.
    pending.set(next, answer(message, next));
    next += 1;
  }
  await Promise.all(pending.values());
};
