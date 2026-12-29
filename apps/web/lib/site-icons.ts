// Every icon and category the site has pages for, read at build time: the
// Pro index when `pnpm site` in the Pro repo has pulled it into public/pro/
// (scripts/pull-pro.mjs), else the free catalog. The icon and category pages
// and their Markdown mirrors are built from it. Imported by blume.config.ts
// through lib/icons-source.ts and lib/llms.ts, so imports stay relative (jiti
// does not apply the `@/` alias).

import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { CATEGORIES, ICONS } from "@heroicons-animated/catalog";

import type { Collection } from "./collections";
import { SEASON_TAGS } from "./season-tags";

/** An icon a page links to: its name, and whether it needs Pro. */
interface IconRef {
  name: string;
  pro: boolean;
}

interface SiteIcon extends IconRef {
  category: string;
  keywords: string[];
}

interface SiteCategory {
  id: string;
  label: string;
  count: number;
}

/** What an icon's page shows. */
interface IconDetail {
  name: string;
  title: string;
  pro: boolean;
  keywords: string[];
  category: SiteCategory;
  /** Icons sharing the most keywords with this one, best first. */
  related: IconRef[];
  /** Others in its category, free first. */
  more: IconRef[];
}

/** What a category's page shows: every icon in it, free first. */
interface CategoryDetail extends SiteCategory {
  icons: IconRef[];
}

/** What a collection's page shows: its icons in the collection's order. */
interface CollectionDetail extends Pick<
  Collection,
  "id" | "label" | "uses" | "gestures"
> {
  icons: IconRef[];
}

/** What /categories shows: each category with a few of its icons. */
interface CategoryOverview extends SiteCategory {
  sample: IconRef[];
}

interface ProIndex {
  icons: {
    name: string;
    category: string;
    keywords: string[];
    set: "core" | "extended";
  }[];
  newCategories: { id: string; label: string }[];
}

const RELATED = 12;
const MORE = 24;
const SAMPLE = 8;

/** "arrow-up-tray" → "Arrow Up Tray". */
const titleOf = (name: string) =>
  name
    .split("-")
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(" ");

const readProIndex = (): ProIndex | undefined => {
  const file = fileURLToPath(
    new URL("../public/pro/icons.json", import.meta.url)
  );
  return existsSync(file)
    ? (JSON.parse(readFileSync(file, "utf-8")) as ProIndex)
    : undefined;
};

const ref = ({ name, pro }: SiteIcon): IconRef => ({ name, pro });

/** Free icons before Pro ones, otherwise in catalog order. */
const freeFirst = (icons: SiteIcon[]) => [
  ...icons.filter((icon) => !icon.pro),
  ...icons.filter((icon) => icon.pro),
];

/** The catalog, indexed for the page builders below. */
interface SiteData {
  /** Whether the Pro index was pulled, so every icon is in it. */
  pro: boolean;
  icons: SiteIcon[];
  categories: SiteCategory[];
  byName: Map<string, SiteIcon>;
  byCategory: Map<string, SiteIcon[]>;
  byKeyword: Map<string, SiteIcon[]>;
  categoryById: Map<string, SiteCategory>;
}

const build = (): SiteData => {
  const pro = readProIndex();
  const icons: SiteIcon[] = pro
    ? pro.icons.map((icon) => ({
        category: icon.category,
        keywords: icon.keywords,
        name: icon.name,
        pro: icon.set === "extended",
      }))
    : ICONS.map((icon) => ({
        category: icon.category,
        keywords: [...icon.keywords],
        name: icon.name,
        pro: false,
      }));

  const labels = new Map<string, string>(
    [...CATEGORIES, ...(pro?.newCategories ?? [])].map(({ id, label }) => [
      id,
      label,
    ])
  );
  const byCategory = new Map<string, SiteIcon[]>();
  for (const icon of icons) {
    const list = byCategory.get(icon.category);
    if (list) {
      list.push(icon);
    } else {
      byCategory.set(icon.category, [icon]);
    }
  }
  const categories: SiteCategory[] = [...byCategory].map(([id, list]) => ({
    count: list.length,
    id,
    label: labels.get(id) ?? titleOf(id),
  }));

  // Icons by keyword, so related icons are found without comparing every pair.
  const byKeyword = new Map<string, SiteIcon[]>();
  for (const icon of icons) {
    for (const keyword of new Set(icon.keywords)) {
      const list = byKeyword.get(keyword);
      if (list) {
        list.push(icon);
      } else {
        byKeyword.set(keyword, [icon]);
      }
    }
  }

  return {
    pro: pro !== undefined,
    byCategory,
    byKeyword,
    byName: new Map(icons.map((icon) => [icon.name, icon])),
    categories,
    categoryById: new Map(
      categories.map((category) => [category.id, category])
    ),
    icons,
  };
};

let cache: SiteData | undefined;
const site = () => {
  cache ??= build();
  return cache;
};

const siteIcons = () => site().icons;
const siteCategories = () => site().categories;

const iconDetail = (name: string): IconDetail | undefined => {
  const { byCategory, byKeyword, byName, categoryById } = site();
  const icon = byName.get(name);
  const category = icon && categoryById.get(icon.category);
  if (!(icon && category)) {
    return undefined;
  }

  const shared = new Map<SiteIcon, number>();
  for (const keyword of new Set(icon.keywords)) {
    if (SEASON_TAGS.has(keyword)) {
      continue;
    }
    for (const other of byKeyword.get(keyword) ?? []) {
      if (other !== icon) {
        shared.set(other, (shared.get(other) ?? 0) + 1);
      }
    }
  }
  const related = [...shared]
    // Most keywords in common first; the same category breaks ties.
    .toSorted(
      ([a, sa], [b, sb]) =>
        sb - sa ||
        Number(b.category === icon.category) -
          Number(a.category === icon.category)
    )
    .slice(0, RELATED)
    .map(([other]) => ref(other));
  const shown = new Set([icon.name, ...related.map((other) => other.name)]);
  const more = freeFirst(byCategory.get(icon.category) ?? [])
    .filter((other) => !shown.has(other.name))
    .slice(0, MORE)
    .map(ref);

  return {
    category,
    keywords: icon.keywords,
    more,
    name: icon.name,
    pro: icon.pro,
    related,
    title: titleOf(icon.name),
  };
};

const categoryDetail = (id: string): CategoryDetail | undefined => {
  const { byCategory, categoryById } = site();
  const category = categoryById.get(id);
  return category
    ? { ...category, icons: freeFirst(byCategory.get(id) ?? []).map(ref) }
    : undefined;
};

/**
 * A collection's icons, in its order. Without the Pro index only the free
 * ones exist; with it, a name the catalog lacks is a typo and fails the build.
 */
const collectionDetail = (collection: Collection): CollectionDetail => {
  const { byName, pro } = site();
  const missing = collection.icons.filter((name) => !byName.has(name));
  if (missing.length > 0 && pro) {
    throw new Error(
      `Collection "${collection.id}" lists icons the catalog doesn't have: ${missing.join(", ")}`
    );
  }
  return {
    icons: collection.icons.flatMap((name) => {
      const icon = byName.get(name);
      return icon ? [ref(icon)] : [];
    }),
    gestures: collection.gestures,
    id: collection.id,
    label: collection.label,
    uses: collection.uses,
  };
};

const categoriesOverview = (): CategoryOverview[] => {
  const { byCategory, categories } = site();
  return categories.map((category) => ({
    ...category,
    sample: freeFirst(byCategory.get(category.id) ?? [])
      .slice(0, SAMPLE)
      .map(ref),
  }));
};

export {
  categoriesOverview,
  categoryDetail,
  collectionDetail,
  iconDetail,
  siteCategories,
  siteIcons,
  titleOf,
};
export type {
  CategoryDetail,
  CategoryOverview,
  CollectionDetail,
  IconDetail,
  IconRef,
  SiteCategory,
};
