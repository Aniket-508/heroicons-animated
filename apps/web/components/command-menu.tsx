import { Dialog } from "@base-ui/react/dialog";
import { ICONS } from "@heroicons-animated/catalog";
import { useSearch } from "blume/hooks";
import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useHotkeys } from "react-hotkeys-hook";

import { HoverIcon, useHoverPlay } from "@/components/hover-icon";
import { IconGlyph } from "@/components/icon-glyph";
import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import type { IconRef } from "@/lib/site-icons";
import { cn } from "@/lib/utils";

// The site's search, ⌘K (or Ctrl K, or `/`) anywhere: icons by name and
// keyword, and every docs page and site page through Blume's search index
// (the icon and category pages are left out of that index: the Icons group
// finds them by name instead).

interface SearchableIcon extends IconRef {
  keywords: readonly string[];
}

interface Item {
  group: string;
  href: string;
  label: string;
  detail?: string;
  /** A Pro icon: marked with a Pro pill under the Esc key. */
  pro?: boolean;
  /** The row's icon, animated while the row is the active one: a catalog name, or the icon a row stands for. */
  icon: string | IconRef;
}

const ICON_LIMIT = 8;
const PAGE_LIMIT = 6;

// The Pro index (every icon, free and Pro) when `pnpm site` has pulled Pro
// into the site (see scripts/pull-pro.mjs); the free catalog otherwise.
const PRO_PULLED = Object.keys(import.meta.glob("../pro/art.tsx")).length > 0;

let iconList: Promise<SearchableIcon[]> | undefined;

const loadIcons = () => {
  iconList ??= PRO_PULLED
    ? fetch("/pro/icons.json")
        .then(
          (response) =>
            response.json() as Promise<{
              icons: { name: string; keywords: string[]; set: string }[];
            }>
        )
        .then(({ icons }) =>
          icons.map(({ keywords, name, set }) => ({
            keywords,
            name,
            pro: set !== "core",
          }))
        )
    : Promise.resolve(
        ICONS.map(({ keywords, name }) => ({ keywords, name, pro: false }))
      );
  return iconList;
};

/** How well an icon matches, lower first; null when it doesn't. */
const iconRank = (icon: SearchableIcon, query: string) => {
  if (icon.name === query) {
    return 0;
  }
  if (icon.name.startsWith(query)) {
    return 1;
  }
  if (icon.name.includes(query)) {
    return 2;
  }
  return icon.keywords.some((keyword) => keyword.startsWith(query)) ? 3 : null;
};

const GO_TO: Item[] = [
  { href: "/icons", label: "Library" },
  { href: "/skill", label: "Skill" },
  { href: "/mcp", label: "MCP" },
  { href: "/docs", label: "Docs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/license", label: "License" },
  { href: "/account", label: "Account" },
  { href: "/changelog", label: "Changelog" },
].map((link) => ({
  ...link,
  group: "Go to",
  icon: "arrow-right",
}));

/** A hit's title or excerpt, which Blume gives as HTML with `<mark>`s, as text. */
const plain = (html: string) =>
  new DOMParser().parseFromString(html, "text/html").body.textContent ?? "";

/** The search field in the header, and the dialog it opens. */
const CommandMenu = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [icons, setIcons] = useState<SearchableIcon[]>([]);
  const [active, setActive] = useState(0);
  const { results, search } = useSearch();
  const list = useRef<HTMLDivElement>(null);
  const trimmed = query.trim().toLowerCase();

  useHotkeys(
    ["mod+k", "/"],
    (event) => {
      event.preventDefault();
      setOpen(true);
    },
    { enableOnFormTags: ["INPUT", "TEXTAREA"], ignoreModifiers: false }
  );

  useEffect(() => {
    if (open) {
      loadIcons()
        .then(setIcons)
        .catch(() => null);
    }
  }, [open]);

  useEffect(() => {
    if (trimmed) {
      search(trimmed).catch(() => null);
    }
  }, [search, trimmed]);

  // A navigation closes it: the header, and so this, persists across pages.
  useEffect(() => {
    const close = () => setOpen(false);
    document.addEventListener("astro:before-preparation", close);
    return () =>
      document.removeEventListener("astro:before-preparation", close);
  }, []);

  const items = useMemo<Item[]>(() => {
    if (!trimmed) {
      return GO_TO;
    }
    const iconItems = icons
      .map((icon) => ({ icon, rank: iconRank(icon, trimmed) }))
      .filter(
        (entry): entry is { icon: SearchableIcon; rank: number } =>
          entry.rank !== null
      )
      .toSorted(
        (a, b) => a.rank - b.rank || a.icon.name.localeCompare(b.icon.name)
      )
      .slice(0, ICON_LIMIT)
      .map(({ icon }) => ({
        group: "Icons",
        href: `/icons/${icon.name}`,
        icon,
        label: icon.name,
        pro: icon.pro,
      }));
    const hits = results?.hits ?? [];
    const pageItems = (docs: boolean) =>
      hits
        .filter((hit) => hit.url.startsWith("/docs") === docs)
        .slice(0, PAGE_LIMIT)
        .map((hit) => ({
          detail: plain(hit.excerpt),
          group: docs ? "Docs" : "Pages",
          href: hit.url,
          icon: docs ? "book-open" : "document-text",
          label: plain(hit.title),
        }));
    return [...iconItems, ...pageItems(true), ...pageItems(false)];
  }, [icons, results, trimmed]);

  useEffect(() => {
    list.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (item: Item | undefined) => {
    if (item) {
      setOpen(false);
      window.location.assign(item.href);
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (index + step + items.length) % items.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      go(items[active]);
    }
  };

  const groups = [...new Set(items.map((item) => item.group))];
  const trigger = useHoverPlay();

  return (
    <Dialog.Root
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          setQuery("");
        }
      }}
      open={open}
    >
      <Dialog.Trigger
        aria-keyshortcuts="Meta+K Control+K"
        aria-label="Search"
        // Below `md` an icon button like its neighbours; from `md` a field.
        className="bg-card shadow-edge hover:bg-muted focus-visible:ring-ring/50 md:bg-secondary/70 md:text-muted-foreground md:hover:bg-secondary md:hover:text-foreground flex size-9 shrink-0 items-center justify-center gap-2 rounded-full text-sm outline-none focus-visible:ring-3 md:w-56 md:justify-start md:px-3.5 md:shadow-none"
        {...trigger.bind}
      >
        <HoverIcon
          className="size-4"
          name="magnifying-glass"
          playing={trigger.playing}
        />
        <span className="hidden flex-1 text-left md:inline">Search…</span>
        <Kbd className="bg-background hidden md:inline-flex">⌘K</Kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs" />
        <Dialog.Popup className="bg-popover text-popover-foreground ring-foreground/10 fixed top-[12vh] left-1/2 z-50 flex w-[min(640px,calc(100vw-2rem))] -translate-x-1/2 flex-col overflow-hidden rounded-2xl shadow-lg ring-1 transition duration-150 outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0">
          <Dialog.Title className="sr-only">Search the site</Dialog.Title>
          <div className="border-border flex items-center gap-2.5 border-b px-4">
            <HoverIcon
              className="text-muted-foreground size-4"
              name="magnifying-glass"
              playing={query.length > 0}
            />
            <input
              aria-activedescendant={
                items[active] ? `command-${active}` : undefined
              }
              aria-controls="command-list"
              aria-expanded="true"
              aria-label="Search icons, docs and pages"
              autoComplete="off"
              className="placeholder:text-muted-foreground h-12 flex-1 bg-transparent text-sm outline-none"
              onChange={(event) => {
                setQuery(event.target.value);
                // A new query starts at the top.
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              placeholder="Search icons, docs and pages…"
              role="combobox"
              spellCheck={false}
              value={query}
            />
            <Kbd>Esc</Kbd>
          </div>
          <div
            className="max-h-[min(60vh,440px)] overflow-y-auto p-1.5"
            id="command-list"
            ref={list}
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- the ARIA combobox pattern: links can't live in a <select>
            role="listbox"
          >
            {items.length === 0 ? (
              <p className="text-muted-foreground px-3 py-8 text-center text-sm">
                Nothing matches “{query.trim()}”.
              </p>
            ) : (
              groups.map((group) => (
                // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a group of the listbox's options
                <div aria-label={group} key={group} role="group">
                  <p className="text-muted-foreground px-2.5 pt-2.5 pb-1 text-xs font-medium">
                    {group}
                  </p>
                  {items.map((item, index) =>
                    item.group === group ? (
                      <a
                        aria-selected={index === active}
                        className={cn(
                          "flex min-w-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm outline-none [&>svg]:size-4 [&>svg]:shrink-0",
                          index === active && "bg-muted"
                        )}
                        data-index={index}
                        href={item.href}
                        id={`command-${index}`}
                        key={item.href}
                        onClick={() => setOpen(false)}
                        onMouseMove={() => setActive(index)}
                        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- each option is a link to its page
                        role="option"
                      >
                        <span className="text-muted-foreground flex size-4 shrink-0 items-center justify-center">
                          {typeof item.icon === "string" ? (
                            <HoverIcon
                              className="size-4"
                              name={item.icon}
                              playing={index === active}
                            />
                          ) : (
                            <IconGlyph
                              className="size-4"
                              icon={item.icon}
                              playing={index === active}
                            />
                          )}
                        </span>
                        <span
                          className={cn(
                            "shrink-0",
                            item.group === "Icons" && "font-mono text-sm"
                          )}
                        >
                          {item.label}
                        </span>
                        {item.detail && (
                          <span className="text-muted-foreground min-w-0 truncate text-xs">
                            {item.detail}
                          </span>
                        )}
                        {/* Sized as the Esc key, at the row's end: the
                            rows' padding puts it right under Esc. */}
                        {item.pro && (
                          <Badge
                            className="ml-auto h-5 rounded-sm border-0 px-1 font-sans"
                            variant="pro"
                          >
                            Pro
                          </Badge>
                        )}
                      </a>
                    ) : null
                  )}
                </div>
              ))
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export { CommandMenu };
