import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { PassThrough } from "node:stream";
import { after, before, describe, test } from "node:test";

import { createClient } from "../src/api.js";
import { handleMessage, serveStdio, TOOLS } from "../src/mcp.js";
import type { McpContext } from "../src/mcp.js";

type ToolCallResult = { content: { text: string }[]; isError?: boolean };

const pascal = (value: string) =>
  value.replaceAll(/(?:^|-)(?<letter>[a-z])/gu, (_, letter: string) =>
    letter.toUpperCase()
  );

const requests: URL[] = [];

const reply = (status: number, body: unknown) =>
  Promise.resolve(Response.json(body, { status }));

/**
 * Stands in for the API: icons in outline are free, `glass` needs a key, and
 * only beaker and bolt exist.
 */
const fakeFetch = ((input: string | URL | Request) => {
  const url = new URL(String(input));
  requests.push(url);
  const name = decodeURIComponent(url.pathname.split("/").at(-1) ?? "");
  if (!["beaker", "bolt"].includes(name)) {
    return reply(404, { error: `There is no icon called "${name}".` });
  }
  const style = url.searchParams.get("style") ?? "outline";
  if (style === "glass") {
    return reply(401, { error: "This style needs Heroicons Animated Pro." });
  }
  const exportName = style === "outline" ? name : `${name}-${style}`;
  const component = `${pascal(exportName)}Icon`;
  const animation = url.searchParams.get("animation");
  return reply(200, {
    animation,
    code: `export function ${component}() {}\n`,
    component,
    dependencies: animation === "motion" ? ["motion"] : [],
    filename: `${exportName}.tsx`,
    format: url.searchParams.get("format"),
    name,
    sound: false,
    style,
    variant: "standard",
  });
}) as typeof fetch;

const callTool = async (
  context: McpContext,
  name: string,
  args: Record<string, unknown>
) => {
  const response = await handleMessage(
    {
      id: 4,
      jsonrpc: "2.0",
      method: "tools/call",
      params: { arguments: args, name },
    },
    context
  );
  assert.ok(response && "result" in response);
  return response.result as ToolCallResult;
};

describe("MCP server", () => {
  let cwd: string;
  let context: McpContext;

  before(async () => {
    cwd = await mkdtemp(path.join(tmpdir(), "heroicons-animated-mcp-"));
    await mkdir(path.join(cwd, "src"));
    await writeFile(
      path.join(cwd, "package.json"),
      JSON.stringify({ dependencies: { next: "*", react: "*" } })
    );
    await writeFile(path.join(cwd, "tsconfig.json"), "{}");
    await writeFile(path.join(cwd, "pnpm-lock.yaml"), "");
    context = {
      client: createClient({ base: "https://api.test", fetch: fakeFetch }),
      cwd,
      version: "0.1.0",
    };
  });

  after(async () => {
    await rm(cwd, { force: true, recursive: true });
  });

  test("initialize echoes a supported protocol and falls back otherwise", async () => {
    const known = await handleMessage(
      {
        id: 1,
        jsonrpc: "2.0",
        method: "initialize",
        params: { capabilities: {}, protocolVersion: "2025-03-26" },
      },
      context
    );
    assert.ok(known && "result" in known);
    const init = known.result as Record<string, unknown>;
    assert.deepEqual(init.capabilities, { tools: { listChanged: false } });
    assert.equal(init.protocolVersion, "2025-03-26");
    assert.deepEqual(init.serverInfo, {
      name: "heroicons-animated",
      version: "0.1.0",
    });

    const unknown = await handleMessage(
      {
        id: 2,
        jsonrpc: "2.0",
        method: "initialize",
        params: { protocolVersion: "1999-01-01" },
      },
      context
    );
    assert.ok(unknown && "result" in unknown);
    const fallback = unknown.result as Record<string, unknown>;
    assert.equal(fallback.protocolVersion, "2025-06-18");
  });

  test("notifications get no answer, unknown methods an error", async () => {
    assert.equal(
      await handleMessage(
        { jsonrpc: "2.0", method: "notifications/initialized" },
        context
      ),
      null
    );
    assert.deepEqual(
      await handleMessage(
        { id: "x", jsonrpc: "2.0", method: "resources/list" },
        context
      ),
      {
        error: { code: -32_601, message: 'Unknown method "resources/list".' },
        id: "x",
        jsonrpc: "2.0",
      }
    );
  });

  test("tools/list offers the hosted tools plus add_icons", async () => {
    const response = await handleMessage(
      { id: 3, jsonrpc: "2.0", method: "tools/list" },
      context
    );
    assert.ok(response && "result" in response);
    const { tools } = response.result as { tools: typeof TOOLS };
    assert.deepEqual(
      tools.map((tool) => tool.name),
      [
        "search_icons",
        "list_categories",
        "get_icon",
        "get_icon_svg",
        "add_icons",
      ]
    );
  });

  test("add_icons writes the project's format into its directory and keeps the barrel", async () => {
    const dir = path.join(cwd, "src", "components", "icons");
    const first = await callTool(context, "add_icons", {
      animation: "motion",
      names: ["bolt", "beaker"],
      style: ["outline", "glass"],
    });
    assert.equal(first.isError, undefined);
    const report = first.content[0]?.text ?? "";
    assert.ok(
      report.includes(
        `Wrote ${path.join("src", "components", "icons", "bolt.tsx")}`
      ),
      report
    );
    assert.match(
      report,
      /"beaker" in glass standard is a Pro icon or style\./u
    );
    assert.match(report, /npx heroicons-animated login/u);
    assert.match(report, /pnpm add motion/u);

    for (const url of requests) {
      assert.equal(url.searchParams.get("format"), "react-ts");
    }
    assert.equal(
      await readFile(path.join(dir, "beaker.tsx"), "utf-8"),
      "export function BeakerIcon() {}\n"
    );
    assert.equal(
      await readFile(path.join(dir, "index.ts"), "utf-8"),
      'export { BeakerIcon } from "./beaker";\nexport { BoltIcon } from "./bolt";\n'
    );

    // A second run leaves the files alone unless told to overwrite them.
    await writeFile(path.join(dir, "bolt.tsx"), "// edited\n");
    const again = await callTool(context, "add_icons", { names: ["bolt"] });
    assert.match(
      again.content[0]?.text ?? "",
      /Skipped .*bolt\.tsx: it already exists/u
    );
    assert.equal(
      await readFile(path.join(dir, "bolt.tsx"), "utf-8"),
      "// edited\n"
    );

    await callTool(context, "add_icons", { names: ["bolt"], overwrite: true });
    assert.equal(
      await readFile(path.join(dir, "bolt.tsx"), "utf-8"),
      "export function BoltIcon() {}\n"
    );
  });

  test("add_icons reports a run where nothing was written as an error", async () => {
    const result = await callTool(context, "add_icons", { names: ["nope"] });
    assert.equal(result.isError, true);
    assert.match(
      result.content[0]?.text ?? "",
      /npx heroicons-animated search nope/u
    );
  });

  test("serves newline-delimited JSON-RPC over a stream", async () => {
    const input = new PassThrough();
    const output = new PassThrough();
    let written = "";
    output.on("data", (chunk: Buffer) => {
      written += chunk.toString();
    });
    const done = serveStdio({ context, input, log: () => {}, output });
    input.write('{"jsonrpc":"2.0","id":1,"method":"ping"}\n');
    input.write("not json\n");
    input.end('{"jsonrpc":"2.0","method":"notifications/initialized"}\n');
    await done;
    // Requests are answered as they finish, so look them up by id.
    const answers = written
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as { id: unknown });
    assert.equal(answers.length, 2);
    assert.deepEqual(
      answers.find((answer) => answer.id === 1),
      { id: 1, jsonrpc: "2.0", result: {} }
    );
    assert.deepEqual(
      answers.find((answer) => answer.id === null),
      {
        error: { code: -32_700, message: "Invalid JSON." },
        id: null,
        jsonrpc: "2.0",
      }
    );
  });
});
