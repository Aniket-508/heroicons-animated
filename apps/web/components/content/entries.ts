// The blog posts, comparisons and changelog entries, read from Blume's content
// collection for the layouts that list them: the sidebars beside an entry
// (components/content/sidebar.astro), the index pages
// (components/content/content-index.astro) and the date above a post.
// Build-time only: it imports Astro's content collection and Blume's data.
import { getCollection } from "astro:content";
import { getBlumeCollection } from "blume/runtime";
import data from "blume:data";

type ContentKind = "blog" | "changelog" | "compare";

interface ContentEntry {
  href: string;
  title: string;
  /** The short name a comparison goes by (`sidebar.label`), else the title. */
  label: string;
  description: string;
  /** Publish date, as an ISO string. */
  date?: string;
  /** A changelog entry's category tag. */
  category?: string;
  /** Reading time in whole minutes. */
  minutes: number;
  /** Position among comparisons (`sidebar.order`). */
  order: number;
}

interface EntryData {
  title?: string;
  description?: string;
  date?: string | Date;
  changelog?: { category?: string; date?: string | Date };
  sidebar?: { label?: string; order?: number };
}

/** What this file reads of an entry in Blume's `docs` collection. */
interface DocsEntry {
  id: string;
  body?: string;
  data: EntryData;
}

const WORDS_PER_MINUTE = 230;

const DATE_FORMAT = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

const SHORT_DATE_FORMAT = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

/** "December 10, 2026". */
const formatDate = (iso: string) => DATE_FORMAT.format(new Date(iso));

/** "Dec 10". */
const formatShortDate = (iso: string) =>
  SHORT_DATE_FORMAT.format(new Date(iso));

/**
 * The kind of entry a route is: a blog post, a comparison, or the changelog
 * (its index included, which shares the entries' sidebar). The blog and
 * compare indexes are landing pages of their own, so they are no kind.
 */
const contentKind = (route: string): ContentKind | null => {
  const path = route.length > 1 ? route.replace(/\/+$/u, "") : route;
  if (path === "/changelog" || path.startsWith("/changelog/")) {
    return "changelog";
  }
  if (path.startsWith("/blog/")) {
    return "blog";
  }
  if (path.startsWith("/compare/")) {
    return "compare";
  }
  return null;
};

const toIso = (value: string | Date | undefined) => {
  if (!value) {
    return;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};

/**
 * Every entry of a kind, the index left out: posts and releases newest first,
 * comparisons in their `sidebar.order`.
 */
const loadEntries = async (kind: ContentKind): Promise<ContentEntry[]> => {
  const routes = getBlumeCollection(data, {
    locale: data.config.i18n?.defaultLocale,
    prefix: `/${kind}/`,
  });
  const routeByEntry = new Map(routes.map((route) => [route.entryId, route]));
  const collection: DocsEntry[] = await getCollection("docs");
  const entries = collection.flatMap((entry) => {
    const route = routeByEntry.get(entry.id);
    if (!route) {
      return [];
    }
    const fields = entry.data;
    const words = entry.body?.split(/\s+/u).length ?? 0;
    return [
      {
        category: fields.changelog?.category,
        date: toIso(fields.date ?? fields.changelog?.date),
        description: fields.description ?? "",
        href: route.path,
        label: fields.sidebar?.label ?? route.title,
        minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
        order: fields.sidebar?.order ?? Number.POSITIVE_INFINITY,
        title: route.title,
      },
    ];
  });
  return entries.toSorted((a, b) =>
    kind === "compare"
      ? a.order - b.order || a.label.localeCompare(b.label)
      : (b.date ?? "").localeCompare(a.date ?? "") ||
        a.title.localeCompare(b.title)
  );
};

/**
 * Three other entries to read next. Comparisons take the ones after this one
 * in order, wrapping around, so every page links on to different neighbours;
 * posts take the newest others.
 */
const relatedEntries = (
  entries: ContentEntry[],
  route: string,
  kind: ContentKind,
  count = 3
): ContentEntry[] => {
  const index = entries.findIndex((entry) => entry.href === route);
  if (kind !== "compare" || index === -1) {
    return entries.filter((entry) => entry.href !== route).slice(0, count);
  }
  return Array.from(
    { length: Math.min(count, entries.length - 1) },
    (_, step) => entries[(index + step + 1) % entries.length]
  ).filter((entry): entry is ContentEntry => entry !== undefined);
};

export {
  contentKind,
  formatDate,
  formatShortDate,
  loadEntries,
  relatedEntries,
};
export type { ContentEntry, ContentKind };
