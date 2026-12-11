// A Blume content source with the icon library's pages. Each page is a
// `mode: custom` MDX entry whose body is the `<IconPage />` island, so the
// icons get Blume's sitemap entries, llms.txt listing, `.md` mirrors, and
// structured data like any content page. Imported by blume.config.ts, so
// imports stay relative (jiti does not apply the `@/` alias).
//
// With the free catalog alone, every icon is at `/icons/<name>`. When the Pro
// set has been pulled in (scripts/pull-pro.mjs writes public/pro/), pages
// follow its categories instead: `/icons/<category>` for each category and
// `/icons/<category>/<name>` for each icon.

import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { CATEGORIES, ICONS } from "@heroicons-animated/catalog";
import type { ContentSource, SourceEntry } from "blume/sources";

import { kebabToPascalCase } from "./kebab-to-pascal";

interface PageSpec {
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  /** The island's props, written as MDX attributes. */
  props: Record<string, string>;
}

const toEntry = ({
  slug,
  title,
  description,
  seoTitle,
  seoDescription,
  props,
}: PageSpec): SourceEntry => {
  const attributes = Object.entries(props)
    .map(([name, value]) => ` ${name}="${value}"`)
    .join("");
  const text = `<IconPage${attributes} />\n`;
  // JSON string literals are valid YAML double-quoted scalars.
  const frontmatter = [
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    "mode: custom",
    "seo:",
    `  title: ${JSON.stringify(seoTitle)}`,
    `  description: ${JSON.stringify(seoDescription)}`,
  ].join("\n");

  return {
    ref: `${slug}.mdx`,
    slug,
    data: {
      title,
      description,
      mode: "custom",
      seo: { title: seoTitle, description: seoDescription },
    },
    body: { format: "mdx", text },
    raw: `---\n${frontmatter}\n---\n\n${text}`,
  };
};

const iconPage = (
  icon: { name: string; keywords: string[] },
  slug: string,
  props: Record<string, string>
): PageSpec => {
  const pascalName = kebabToPascalCase(icon.name);
  return {
    description: `Animated ${icon.name.replaceAll("-", " ")} icon for React`,
    props,
    seoDescription: `Animated ${icon.name} icon. Smooth animations, copy-paste ready. Keywords: ${icon.keywords.slice(0, 5).join(", ")}.`,
    seoTitle: `${pascalName} Icon - Animated Icon for React`,
    slug,
    title: pascalName,
  };
};

interface ProIndex {
  icons: { name: string; category: string; keywords: string[] }[];
  newCategories: { id: string; label: string }[];
}

/** The Pro index, when it has been pulled into this site. */
const readProIndex = (): ProIndex | undefined => {
  const file = fileURLToPath(
    new URL("../public/pro/icons.json", import.meta.url)
  );
  return existsSync(file)
    ? (JSON.parse(readFileSync(file, "utf-8")) as ProIndex)
    : undefined;
};

const proPages = ({ icons, newCategories }: ProIndex): PageSpec[] => {
  const labels = new Map(
    [...CATEGORIES, ...newCategories].map(({ id, label }) => [id, label])
  );
  const used = [...new Set(icons.map((icon) => icon.category))];
  const categories = used.map((id): PageSpec => {
    const label = labels.get(id) ?? id;
    const count = icons.filter((icon) => icon.category === id).length;
    return {
      description: `${count} animated ${label.toLowerCase()} icons`,
      props: { category: id },
      seoDescription: `${count} animated ${label.toLowerCase()} icons in six styles, standard or sharp, ready to copy as SVG or code.`,
      seoTitle: `${label} Icons - Animated Icons`,
      slug: id,
      title: `${label} icons`,
    };
  });
  return [
    ...categories,
    ...icons.map((icon) =>
      iconPage(icon, `${icon.category}/${icon.name}`, {
        category: icon.category,
        name: icon.name,
      })
    ),
  ];
};

const iconsSource = (): ContentSource => {
  const pro = readProIndex();
  const pages = pro
    ? proPages(pro)
    : ICONS.map((icon) => iconPage(icon, icon.name, { name: icon.name }));
  const entries = pages.map(toEntry);
  const rawByRef = new Map(entries.map((entry) => [entry.ref, entry.raw]));

  return {
    name: "icons",
    prefix: "icons",
    staged: true,
    monolingual: true,
    load: () => Promise.resolve({ entries, diagnostics: [] }),
    read: (ref) => Promise.resolve(rawByRef.get(ref) ?? ""),
  };
};

export { iconsSource };
