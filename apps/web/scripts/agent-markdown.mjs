// Serves each page's Markdown twin to AI agents that identify themselves by
// user agent. Blume already rewrites a page to its `.md` twin for a request
// that asks for Markdown (`Accept: text/markdown`), but crawlers such as
// GPTBot or PerplexityBot ask for HTML. Vercel serves the prerendered pages
// from its static layer, so the routing config is the only place to answer
// them: after `blume build`, this copies Blume's Markdown rewrites into
// `.vercel/output/config.json` once more, keyed on the user agent instead of
// `Accept`, and adds `User-Agent` to their `Vary` so shared caches keep the
// two answers apart.
//
// Search engines' own crawlers (Googlebot, Bingbot) are left out on purpose:
// they index the HTML people see.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const config = path.resolve(
  import.meta.dirname,
  "../.vercel/output/config.json"
);

// Crawlers that train on or cite pages, and the fetchers assistants use when
// someone asks them about a page. Matched anywhere in the header.
const AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "CCBot",
  "cohere-ai",
  "MistralAI-User",
  "DuckAssistBot",
  "meta-externalagent",
  "meta-externalfetcher",
  "Amazonbot",
  "Applebot-Extended",
  "Bytespider",
  "YouBot",
  "Diffbot",
];

const USER_AGENT = {
  key: "user-agent",
  type: "header",
  value: `^.*(?:${AGENTS.map((name) => name.replaceAll("-", String.raw`\-`)).join("|")}).*$`,
};

const VARY = "Accept, User-Agent";

/** Blume's rewrite of a page to its twin: an `Accept` condition and a `.md` destination. */
const isMarkdownRewrite = (route) =>
  typeof route.dest === "string" &&
  route.dest.endsWith(".md") &&
  route.status === undefined &&
  route.has?.some((condition) => condition.key === "accept");

if (existsSync(config)) {
  const output = JSON.parse(readFileSync(config, "utf-8"));
  const routes = output.routes ?? [];
  const rewrites = routes.filter(isMarkdownRewrite);

  if (rewrites.length === 0) {
    console.warn(
      "agent-markdown: no Markdown rewrites in config.json; user agents not wired"
    );
  } else {
    // Blume writes each rewrite twice, once per `Accept` condition; one per
    // page pattern is enough here.
    const seen = new Set();
    const agentRoutes = [];
    for (const { src, dest, headers } of rewrites) {
      if (!seen.has(src)) {
        seen.add(src);
        agentRoutes.push({
          src,
          dest,
          headers: { ...headers, vary: VARY },
          has: [USER_AGENT],
        });
      }
    }

    // Every route Blume stamps `Vary: Accept` on now varies by both.
    for (const route of routes) {
      if (route.headers?.vary === "Accept") {
        route.headers.vary = VARY;
      }
    }

    // Right after Blume's rewrites, so they too run before the filesystem.
    routes.splice(routes.lastIndexOf(rewrites.at(-1)) + 1, 0, ...agentRoutes);
    writeFileSync(config, `${JSON.stringify(output, null, 2)}\n`);
    console.log(
      `agent-markdown: ${agentRoutes.length} user-agent rewrites to Markdown twins`
    );
  }
}
