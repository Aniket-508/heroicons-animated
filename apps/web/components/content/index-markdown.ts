// The Markdown an index page's `<ContentIndex>` becomes for agents (the
// page's .md copy, llms-full.txt): a link per entry, then the page's own
// Markdown. Runs from blume.config.ts, outside the site build, so it reads
// the entries' front matter from disk rather than the content collection.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/** A front-matter value; `pattern` captures it as its `value` group. */
const field = (frontmatter: string, pattern: RegExp) =>
  frontmatter
    .match(pattern)
    ?.groups?.value?.trim()
    .replaceAll(/^["']|["']$/gu, "");

const contentIndexMarkdown = (
  contentDir: string,
  kind: string,
  body: string
): string => {
  const dir = path.join(contentDir, kind);
  const entries = readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") && file !== "index.mdx")
    .map((file) => {
      const frontmatter =
        field(
          readFileSync(path.join(dir, file), "utf-8"),
          /^---\r?\n(?<value>[\s\S]*?)\r?\n---/u
        ) ?? "";
      return {
        date: field(frontmatter, /^date:\s*(?<value>.+)$/mu) ?? "",
        description:
          field(frontmatter, /^description:\s*(?<value>.+)$/mu) ?? "",
        href: `/${kind}/${file.slice(0, -".mdx".length)}`,
        order: Number(
          field(frontmatter, /^\s+order:\s*(?<value>\d+)\s*$/mu) ?? "999"
        ),
        title: field(frontmatter, /^title:\s*(?<value>.+)$/mu) ?? file,
      };
    })
    .toSorted((a, b) =>
      kind === "compare"
        ? a.order - b.order
        : b.date.localeCompare(a.date) || a.title.localeCompare(b.title)
    );
  const list = entries
    .map(
      ({ date, description, href, title }) =>
        `- [${title}](${href})${date ? ` (${date})` : ""}: ${description}`
    )
    .join("\n");
  return body.trim() ? `${list}\n\n${body.trim()}` : list;
};

export { contentIndexMarkdown };
