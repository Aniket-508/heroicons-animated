import {
  CATEGORIES,
  ICON_STYLES,
  ICONS,
  STATE_CATEGORY,
  STATE_ICONS,
} from "@heroicons-animated/catalog";
import type {
  CatalogIcon,
  CategoryId,
  IconState,
} from "@heroicons-animated/catalog";
import {
  Bars3BottomLeftIcon,
  LockClosedIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";
import Fuse from "fuse.js";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { toast } from "sonner";

import { AnimatedIcon } from "@/components/animated-icon";
import { IconInspector } from "@/components/icon-inspector";
import type { InspectorSettings } from "@/components/icon-inspector";
import { SearchInput } from "@/components/search-input";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Digits } from "@/components/ui/digits";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Raised } from "@/components/ui/raised";
import { Separator } from "@/components/ui/separator";
import { inPlace } from "@/components/ui/sonner";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ANALYTIC_EVENT, track } from "@/lib/analytics";
import { exportIcon, FORMATS } from "@/lib/formats";
import { cn } from "@/lib/utils";
import type { AnimatedIconHandle } from "@/types/icon";

const SETTINGS_KEY = "ha-inspector";

const DEFAULT_SETTINGS: InspectorSettings = {
  format: "react",
  size: 24,
  color: "#000000",
  useCurrentColor: true,
  strokeWidth: 1.5,
  scaleStroke: false,
  copyOnClick: true,
};

// Pro categories of the extended set, listed ahead of launch (plans §6.4).
const EXTENDED_PREVIEW = [
  "Food & drink",
  "Sports & games",
  "Health & science",
  "Nature & garden",
  "Emoji & faces",
  "Events & holidays",
];

const COUNT_BY_CATEGORY: Record<string, number> = {
  [STATE_CATEGORY.id]: STATE_ICONS.size,
};
for (const icon of ICONS) {
  COUNT_BY_CATEGORY[icon.category] =
    (COUNT_BY_CATEGORY[icon.category] ?? 0) + 1;
}

const fuse = new Fuse(ICONS, {
  keys: [
    { name: "name", weight: 3 },
    { name: "keywords", weight: 2 },
  ],
  threshold: 0.3,
  ignoreLocation: true,
  findAllMatches: true,
  minMatchCharLength: 2,
});

/** A category, or the icons with states from every category. */
type LibraryFilter = CategoryId | typeof STATE_CATEGORY.id;

const FILTERS = [STATE_CATEGORY, ...CATEGORIES];

const isFilter = (value: string | null): value is LibraryFilter =>
  FILTERS.some((filter) => filter.id === value);

const LG = "(min-width: 1024px)";

const STYLE_TAB =
  "rounded-lg px-2.5 capitalize data-pressed:bg-card data-pressed:shadow-xs";

/** Mirrors search and category to the query string, keeping the router's state. */
const writeQuery = (key: string, value: string | null) => {
  const url = new URL(window.location.href);
  if (value) {
    url.searchParams.set(key, value);
  } else {
    url.searchParams.delete(key);
  }
  window.history.replaceState(window.history.state, "", url);
};

const SidebarButton = ({
  active,
  label,
  count,
  icon,
  onClick,
}: {
  active: boolean;
  label: string;
  count: number;
  icon?: React.ReactNode;
  onClick: () => void;
}) => (
  <Button
    aria-current={active ? "true" : undefined}
    className="text-muted-foreground aria-[current]:bg-muted aria-[current]:text-foreground w-full justify-start gap-2 px-3 font-normal"
    onClick={onClick}
    size="lg"
    variant="ghost"
  >
    {icon}
    <span className="flex-1 truncate text-left">{label}</span>
    <span className="font-mono text-xs tabular-nums">{count}</span>
  </Button>
);

const Sidebar = ({
  category,
  onCategory,
}: {
  category: LibraryFilter | null;
  onCategory: (category: LibraryFilter | null) => void;
}) => (
  <div className="flex h-full flex-col">
    <nav
      aria-label="Categories"
      className="scroll-fade-y no-scrollbar flex-1 overflow-y-auto p-3"
    >
      <SidebarButton
        active={category === null}
        count={ICONS.length}
        icon={<Squares2X2Icon aria-hidden="true" className="size-4" />}
        label="All icons"
        onClick={() => onCategory(null)}
      />
      <p className="text-muted-foreground mt-4 mb-1 px-3 font-mono text-xs tracking-wider uppercase">
        Core
      </p>
      {FILTERS.map((item) => (
        <SidebarButton
          active={category === item.id}
          count={COUNT_BY_CATEGORY[item.id] ?? 0}
          key={item.id}
          label={item.label}
          onClick={() => onCategory(item.id)}
        />
      ))}
      <p className="text-primary mt-4 mb-1 flex items-center gap-1.5 px-3 font-mono text-xs tracking-wider uppercase">
        Extended · Pro
      </p>
      {EXTENDED_PREVIEW.map((label) => (
        <a
          className={cn(
            buttonVariants({ variant: "ghost", size: "lg" }),
            "text-muted-foreground/60 w-full justify-start gap-2 px-3 font-normal"
          )}
          href="/pricing"
          key={label}
        >
          <LockClosedIcon aria-hidden="true" />
          <span className="flex-1 truncate text-left">{label}</span>
          <Badge variant="secondary">Pro</Badge>
        </a>
      ))}
    </nav>
    <Separator />
    <div className="flex flex-col gap-2 p-3">
      <p className="text-muted-foreground px-3 font-mono text-xs">
        Licence: Free
      </p>
      <a
        className={cn(
          buttonVariants({ variant: "secondary", size: "lg" }),
          "w-full"
        )}
        href="/pricing"
      >
        Get Pro
      </a>
    </div>
  </div>
);

const GridCell = ({
  icon,
  index,
  selected,
  onSelect,
  onKeyDown,
}: {
  icon: CatalogIcon;
  index: number;
  selected: boolean;
  onSelect: (name: string) => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>, index: number) => void;
}) => {
  const animationRef = useRef<AnimatedIconHandle | null>(null);

  return (
    <Button
      aria-pressed={selected}
      className="group aria-pressed:bg-muted aspect-square h-auto w-full min-w-0 flex-col gap-3 rounded-2xl px-1 font-normal [contain-intrinsic-size:auto_96px] [content-visibility:auto] [&_svg:not([class*='size-'])]:size-6"
      data-index={index}
      onClick={() => onSelect(icon.name)}
      onKeyDown={(event) => onKeyDown(event, index)}
      onMouseEnter={() => animationRef.current?.startAnimation()}
      onMouseLeave={() => animationRef.current?.stopAnimation()}
      tabIndex={selected ? 0 : -1}
      variant="ghost"
    >
      <AnimatedIcon
        className="pointer-events-none flex items-center justify-center"
        name={icon.name}
        ref={animationRef}
      />
      <span className="text-muted-foreground group-aria-pressed:text-foreground w-full truncate px-1 text-center font-mono text-xs">
        {icon.name}
      </span>
    </Button>
  );
};

const readSettings = (): InspectorSettings => {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    return saved
      ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }
      : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
};

const IconLibrary = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<LibraryFilter | null>(null);
  const [selectedName, setSelectedName] = useState(ICONS[0].name);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const deferredSearch = useDeferredValue(search);

  // URL and saved settings are read after hydration so the server render matches.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // oxlint-disable-next-line react/set-state-in-effect -- hydration-safe read of the URL
    setSearch(params.get("search") ?? "");
    const fromUrl = params.get("category");
    setCategory(isFilter(fromUrl) ? fromUrl : null);
    setSettings(readSettings());
    const fromIcon = params.get("icon");
    if (fromIcon && ICONS.some((icon) => icon.name === fromIcon)) {
      setSelectedName(fromIcon);
      // An icon in the URL (an icon page's "Open in the library"): its
      // inspector opens in the bottom sheet below `lg`.
      if (!window.matchMedia(LG).matches) {
        setSheetOpen(true);
      }
    }
  }, []);

  // Bring the chosen icon into view beside its inspector from `lg`.
  useEffect(() => {
    const wide = window.matchMedia(LG);
    if (wide.matches) {
      gridRef.current
        ?.querySelector<HTMLElement>("[aria-pressed='true']")
        ?.scrollIntoView({ block: "center" });
    }
    // The sheet belongs to narrow layouts; widening hands over to the column.
    const close = (event: MediaQueryListEvent) => {
      if (event.matches) setSheetOpen(false);
    };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const selected = ICONS.find((icon) => icon.name === selectedName) ?? ICONS[0];

  const results = useMemo(() => {
    const matches = deferredSearch.trim()
      ? fuse.search(deferredSearch).map((result) => result.item)
      : ICONS;
    if (category === STATE_CATEGORY.id) {
      return matches.filter((icon) => STATE_ICONS.has(icon.name));
    }
    return category
      ? matches.filter((icon) => icon.category === category)
      : matches;
  }, [deferredSearch, category]);

  const changeSearch = (value: string) => {
    setSearch(value);
    writeQuery("search", value || null);
  };

  const changeCategory = (value: LibraryFilter | null) => {
    setCategory(value);
    writeQuery("category", value);
    setDrawerOpen(false);
    gridRef.current?.scrollTo({ top: 0 });
  };

  const updateSettings = (patch: Partial<InspectorSettings>) => {
    setSettings((current) => {
      const next = { ...current, ...patch };
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        // Storage blocked: settings last for this visit.
      }
      return next;
    });
  };

  const exportOptions = (name: string, state: IconState) => ({
    name,
    state,
    size: settings.size,
    color: settings.useCurrentColor ? null : settings.color,
    strokeWidth: settings.strokeWidth,
    scaleStroke: settings.scaleStroke,
  });

  const formatLabel =
    FORMATS.find((format) => format.id === settings.format)?.label ?? "";

  const copy = async (name: string, state: IconState = "idle") => {
    track(ANALYTIC_EVENT.ICON_COPY, { icon: name, format: settings.format });
    await navigator.clipboard.writeText(
      await exportIcon(settings.format, exportOptions(name, state))
    );
  };

  const download = async (name: string, state: IconState = "idle") => {
    const format = FORMATS.find((item) => item.id === settings.format);
    if (!format?.download) return;
    track(ANALYTIC_EVENT.ICON_DOWNLOAD, { icon: name, format: format.id });
    const content = await exportIcon(format.id, exportOptions(name, state));
    const url = URL.createObjectURL(
      new Blob([content], {
        type: format.download === "svg" ? "image/svg+xml" : "text/plain",
      })
    );
    const link = document.createElement("a");
    link.href = url;
    const suffix = format.id === "svg" && state !== "idle" ? `-${state}` : "";
    link.download = `${name}${suffix}.${format.download}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const select = (name: string, { copyIt = false } = {}) => {
    setSelectedName(name);
    // A query parameter, not a page: the grid stays put.
    writeQuery("icon", name);
    if (!window.matchMedia(LG).matches) {
      setSheetOpen(true);
    }
    if (copyIt && settings.copyOnClick) {
      copy(name)
        .then(() =>
          toast.success(`Copied ${name} as ${formatLabel}`, {
            ...inPlace("library"),
            // The icon itself, in place of a tick.
            icon: (
              <AnimatedIcon
                className="text-foreground flex size-5 [&_svg]:size-full"
                name={name}
              />
            ),
          })
        )
        .catch(() =>
          toast.error("Couldn't copy to the clipboard", inPlace("library"))
        );
    }
  };

  const onCellKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const grid = gridRef.current?.querySelector<HTMLElement>("[data-grid]");
    if (!grid) return;
    const columns =
      getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const step: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: columns,
      ArrowUp: -columns,
    };
    if (event.key === "Enter") {
      event.preventDefault();
      select(results[index].name, { copyIt: true });
      return;
    }
    if (!(event.key in step)) return;
    event.preventDefault();
    const next = Math.min(
      results.length - 1,
      Math.max(0, index + step[event.key])
    );
    select(results[next].name);
    grid.querySelector<HTMLElement>(`[data-index="${next}"]`)?.focus();
  };

  const activeLabel = category
    ? FILTERS.find((item) => item.id === category)?.label
    : "All icons";

  const inspectorProps = {
    icon: selected,
    onCopy: copy,
    onDownload: download,
    onSelect: (name: string) => select(name),
    onSettingsChange: updateSettings,
    settings,
  };

  return (
    <TooltipProvider>
      <div className="mx-auto flex w-full max-w-[1600px] gap-3 p-3 lg:h-[calc(100dvh-var(--header-height))]">
        <h1 className="sr-only">Icons</h1>

        <aside className="hidden w-60 shrink-0 xl:block">
          <Raised className="h-full" panelClassName="overflow-hidden">
            <Sidebar category={category} onCategory={changeCategory} />
          </Raised>
        </aside>

        <section aria-label="Icon grid" className="flex min-w-0 flex-1">
          <Card className="w-full gap-0 rounded-3xl py-0">
            <div className="flex flex-col gap-3 p-4">
              <div className="flex gap-2">
                <Button
                  aria-label="Open categories"
                  className="h-10 xl:hidden"
                  onClick={() => setDrawerOpen(true)}
                  size="lg"
                  variant="secondary"
                >
                  <Bars3BottomLeftIcon aria-hidden="true" />
                  <span className="hidden sm:inline">{activeLabel}</span>
                </Button>
                <div className="flex-1">
                  <SearchInput
                    resultCount={results.length}
                    searchValue={search}
                    setSearchValue={changeSearch}
                    totalCount={ICONS.length}
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <ToggleGroup
                  aria-label="Style"
                  className="bg-muted rounded-xl p-1"
                  size="sm"
                  spacing={0}
                  value={["outline"]}
                >
                  {ICON_STYLES.map((style) =>
                    style === "outline" ? (
                      <ToggleGroupItem
                        className={STYLE_TAB}
                        key={style}
                        value={style}
                      >
                        {style}
                      </ToggleGroupItem>
                    ) : (
                      <Tooltip key={style}>
                        <TooltipTrigger
                          render={
                            <ToggleGroupItem
                              className={STYLE_TAB}
                              disabled
                              value={style}
                            />
                          }
                        >
                          {style !== "solid" && (
                            <LockClosedIcon
                              aria-hidden="true"
                              className="text-primary"
                            />
                          )}
                          {style}
                        </TooltipTrigger>
                        <TooltipContent>
                          {style === "solid" ? "Animating soon" : "Pro"}
                        </TooltipContent>
                      </Tooltip>
                    )
                  )}
                </ToggleGroup>
                <p className="text-muted-foreground font-mono text-xs">
                  <Digits>{results.length}</Digits>{" "}
                  {results.length === 1 ? "icon" : "icons"} · {activeLabel}
                </p>
              </div>
            </div>
            <Separator />

            <div
              className="scroll-fade-y no-scrollbar flex-1 overflow-y-auto p-3"
              ref={gridRef}
            >
              {results.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-16 text-center">
                  <p className="text-muted-foreground font-sans text-sm">
                    No icons match “{search}”
                    {category ? ` in ${activeLabel}` : ""}.
                  </p>
                  <Button
                    onClick={() => {
                      changeSearch("");
                      changeCategory(null);
                    }}
                    variant="link"
                  >
                    Clear filters
                  </Button>
                </div>
              ) : (
                <div
                  className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-1"
                  data-grid
                >
                  {results.map((icon, index) => (
                    <GridCell
                      icon={icon}
                      index={index}
                      key={icon.name}
                      onKeyDown={onCellKeyDown}
                      onSelect={(name) => select(name, { copyIt: true })}
                      selected={icon.name === selected.name}
                    />
                  ))}
                </div>
              )}
            </div>
          </Card>
        </section>

        <aside
          aria-label="Icon details"
          className="hidden w-80 shrink-0 lg:block"
        >
          <Card className="flex h-full flex-col gap-0 overflow-hidden rounded-3xl p-5">
            <IconInspector {...inspectorProps} />
          </Card>
        </aside>
      </div>

      {/* The library's own panels rise from the bottom; the left sheet is
          the site's navigation. */}
      <Drawer onOpenChange={setDrawerOpen} open={drawerOpen} showSwipeHandle>
        <DrawerContent>
          <DrawerHeader className="sr-only">
            <DrawerTitle>Categories</DrawerTitle>
            <DrawerDescription>Filter the icons by category.</DrawerDescription>
          </DrawerHeader>
          <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
            <Sidebar category={category} onCategory={changeCategory} />
          </div>
        </DrawerContent>
      </Drawer>

      <Drawer onOpenChange={setSheetOpen} open={sheetOpen} showSwipeHandle>
        <DrawerContent>
          <DrawerHeader className="sr-only">
            <DrawerTitle>Icon details</DrawerTitle>
            <DrawerDescription>
              Preview, customise and copy {selected.name}.
            </DrawerDescription>
          </DrawerHeader>
          <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto p-5 pt-3">
            <IconInspector {...inspectorProps} />
          </div>
        </DrawerContent>
      </Drawer>
    </TooltipProvider>
  );
};

export { IconLibrary };
