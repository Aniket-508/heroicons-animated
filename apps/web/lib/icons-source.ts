// Blume content sources for the icon and category pages. Each page is a
// `mode: custom` MDX entry whose body is one island with its data as a prop,
// so the pages get Blume's sitemap entries, llms.txt listing, `.md` mirrors,
// and structured data like any content page. Imported by blume.config.ts, so
// imports stay relative (jiti does not apply the `@/` alias).
//
// - `/icons/<name>`: every icon, free and Pro, at the URL the free icons have
//   always had. The library itself is `/icons` (content/icons/index.mdx).
// - `/categories` and `/categories/<id>`: the categories, and each one's icons.
// - `/<collection slug>` (`/christmas-icons`): each collection in lib/collections.ts.

import type { ContentSource, SourceEntry } from "blume/sources";

import { COLLECTIONS } from "./collections";
import {
  categoriesOverview,
  categoryDetail,
  collectionDetail,
  iconDetail,
  siteCategories,
  siteIcons,
} from "./site-icons";

interface PageSpec {
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  /** The social card, when the page has its own instead of the site's. */
  image?: string;
  /** The island, with its data written as a JSX expression. */
  island: string;
  props: Record<string, string | object>;
}

const toEntry = ({
  slug,
  title,
  description,
  seoTitle,
  seoDescription,
  image,
  island,
  props,
}: PageSpec): SourceEntry => {
  // Strings as attributes, objects as expressions: JSON is a valid JS
  // expression, so MDX hands the island the same object.
  const attributes = Object.entries(props)
    .map(([name, value]) =>
      typeof value === "string"
        ? ` ${name}="${value}"`
        : ` ${name}={${JSON.stringify(value)}}`
    )
    .join("");
  const text = `<${island}${attributes} />\n`;
  // JSON string literals are valid YAML double-quoted scalars.
  const frontmatter = [
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    "mode: custom",
    "seo:",
    `  title: ${JSON.stringify(seoTitle)}`,
    `  description: ${JSON.stringify(seoDescription)}`,
    ...(image === undefined ? [] : [`  image: ${JSON.stringify(image)}`]),
    "search:",
    "  exclude: true",
  ].join("\n");

  return {
    ref: `${slug}.mdx`,
    slug,
    data: {
      title,
      description,
      mode: "custom",
      seo: {
        title: seoTitle,
        description: seoDescription,
        ...(image === undefined ? {} : { image }),
      },
      // The ⌘K menu finds icons by name; thousands of icon pages would
      // swamp the site search index.
      search: { exclude: true },
    },
    body: { format: "mdx", text },
    raw: `---\n${frontmatter}\n---\n\n${text}`,
  };
};

const sourceOf = (
  name: string,
  pages: PageSpec[],
  prefix?: string
): ContentSource => {
  const entries = pages.map(toEntry);
  const rawByRef = new Map(entries.map((entry) => [entry.ref, entry.raw]));
  return {
    name,
    ...(prefix === undefined ? {} : { prefix }),
    staged: true,
    monolingual: true,
    load: () => Promise.resolve({ entries, diagnostics: [] }),
    read: (ref) => Promise.resolve(rawByRef.get(ref) ?? ""),
  };
};

/** `/icons/<name>` for every icon. */
const iconsSource = (): ContentSource =>
  sourceOf(
    "icons",
    siteIcons().flatMap(({ name }): PageSpec[] => {
      const detail = iconDetail(name);
      if (!detail) {
        return [];
      }
      const words = name.replaceAll("-", " ");
      const keywords = detail.keywords.slice(0, 5).join(", ");
      return [
        {
          description: `Animated ${words} icon, with its own motion and sound`,
          island: "IconDetailPage",
          props: { data: detail, name },
          seoDescription: detail.pro
            ? `Animated ${words} icon in Heroicons' style, in six styles with standard or sharp corners. Copy it as SVG or code. Keywords: ${keywords}.`
            : `Free animated ${words} icon for React, Vue, Svelte and more. Copy-paste ready, MIT licensed. Keywords: ${keywords}.`,
          seoTitle: detail.title,
          slug: name,
          title: `${detail.title} icon`,
        },
      ];
    }),
    "icons"
  );

/** `/categories`, and `/categories/<id>` for each category. */
const categoriesSource = (): ContentSource => {
  const categories = siteCategories();
  const total = categories.reduce((sum, { count }) => sum + count, 0);
  return sourceOf("categories", [
    {
      description: `${total.toLocaleString("en-US")} animated icons in ${categories.length} categories`,
      island: "CategoriesPage",
      props: { data: categoriesOverview() },
      seoDescription: `Browse ${total.toLocaleString("en-US")} animated icons by category, from interface and arrows to weather, food and finance.`,
      seoTitle: "Categories",
      slug: "categories",
      title: "Icon categories",
    },
    ...categories.flatMap(({ id }): PageSpec[] => {
      const detail = categoryDetail(id);
      if (!detail) {
        return [];
      }
      const lower = detail.label.toLowerCase();
      return [
        {
          description: `${detail.count} animated ${lower} icons`,
          island: "CategoryPage",
          props: { category: id, data: detail },
          seoDescription: `${detail.count} animated ${lower} icons with motion and sound, ready to copy as SVG or code for React, Vue, Svelte and more.`,
          seoTitle: detail.label,
          slug: `categories/${id}`,
          title: `${detail.label} icons`,
        },
      ];
    }),
  ]);
};

/** A page for each collection, at its own top-level path. */
const collectionsSource = (): ContentSource =>
  sourceOf(
    "collections",
    COLLECTIONS.map((collection): PageSpec => {
      const detail = collectionDetail(collection);
      const count = detail.icons.length;
      const { label } = collection;
      return {
        description: `${count} animated ${label} icons in Heroicons' style`,
        image: collection.image,
        island: "CollectionPage",
        props: { collection: collection.id, data: detail },
        seoDescription: `${count} animated ${label} icons in Heroicons' style: ${collection.highlights}. Preview the animations and copy SVG or code for React, Vue, Svelte and more.`,
        seoTitle: `${collection.label} icons, animated`,
        slug: collection.slug,
        title: `${collection.label} icons`,
      };
    })
  );

export { categoriesSource, collectionsSource, iconsSource };
