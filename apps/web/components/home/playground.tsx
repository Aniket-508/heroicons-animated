// The hero's working piece of the library: search the free icons, pick one,
// see it in every style and copy the command that adds it.
import { ICONS } from "@heroicons-animated/catalog";
import {
  ArrowRightIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useMemo, useState } from "react";

import { CliBlock } from "@/components/cli-block";
import { StyleGlyph } from "@/components/home/glyph";
import { HoverIcon } from "@/components/home/hover-icon";
import { HAS_PRO, ProPreview } from "@/components/home/pro-preview";
import type { ProStyle } from "@/components/home/pro-preview";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Digits } from "@/components/ui/digits";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Raised } from "@/components/ui/raised";
import { PRO } from "@/constants";
import { cn } from "@/lib/utils";

/** What the grid opens on: icons whose motion reads at a glance. */
const FEATURED = [
  "bell",
  "heart",
  "rocket-launch",
  "envelope",
  "lock-closed",
  "camera",
  "musical-note",
  "sparkles",
  "cog-6-tooth",
  "paper-airplane",
  "trash",
  "sun",
  "moon",
  "fire",
  "gift",
  "bolt",
  "truck",
  "microphone",
  "calendar",
  "map-pin",
  "shopping-cart",
  "chart-bar",
  "cloud-arrow-up",
  "arrow-path",
  "eye",
  "face-smile",
  "flag",
  "globe-alt",
  "hand-thumb-up",
  "home",
  "key",
  "light-bulb",
  "magnifying-glass",
  "megaphone",
  "puzzle-piece",
  "speaker-wave",
  "star",
  "trophy",
  "user",
  "wifi",
];
const FREE_STYLES: ReadonlySet<string> = new Set(["outline", "solid"]);
// The library without the Pro set can only copy the outline.
const STYLES: readonly ProStyle[] = HAS_PRO ? PRO.STYLES : ["outline"];
/** The query parameter each library, Pro and free, reads its search from. */
const SEARCH_PARAM = HAS_PRO ? "q" : "search";

const DEFAULT_ICONS = FEATURED.flatMap((name) => {
  const icon = ICONS.find((candidate) => candidate.name === name);
  return icon ? [icon] : [];
});

const search = (query: string) => {
  const words = query
    .toLowerCase()
    .split(/[\s-]+/u)
    .filter(Boolean);
  if (words.length === 0) {
    return DEFAULT_ICONS;
  }
  return ICONS.filter(({ name, keywords }) =>
    words.every(
      (word) =>
        name.includes(word) ||
        keywords.some((keyword) => keyword.toLowerCase().startsWith(word))
    )
  );
};

/** An icon in a style: the animated outline, the free solid, or a Pro preview. */
const StyledIcon = ({
  name,
  style,
  playing,
  className,
}: {
  name: string;
  style: ProStyle;
  playing?: boolean;
  className?: string;
}) => {
  if (style === "outline") {
    return <HoverIcon className={className} name={name} playing={playing} />;
  }
  if (style === "solid") {
    return <StyleGlyph className={className} name={name} variant="solid" />;
  }
  return <ProPreview className={className} name={name} style={style} />;
};

/** The large icon. Keyed by name, so each pick plays once as it arrives. */
const Stage = ({ name, style }: { name: string; style: ProStyle }) => {
  const [playing, setPlaying] = useState(false);

  // The short wait lets the icon mount before it plays.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const start = window.setTimeout(() => setPlaying(true), 60);
    const stop = window.setTimeout(() => setPlaying(false), 1600);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(stop);
    };
  }, []);

  return (
    <div className="bg-card shadow-edge flex min-h-44 flex-1 items-center justify-center rounded-xl">
      <StyledIcon
        className="size-24"
        name={name}
        playing={playing}
        style={style}
      />
    </div>
  );
};

const Inspector = ({ name }: { name: string }) => {
  const [style, setStyle] = useState<ProStyle>("outline");
  const isFree = FREE_STYLES.has(style);

  return (
    <div className="bg-muted/50 flex flex-col gap-4 border-t p-4 sm:p-5 lg:border-t-0 lg:border-l">
      <div className="flex items-center justify-between gap-3">
        <span className="font-sans text-base font-medium capitalize">
          {name.replaceAll("-", " ")}
        </span>
        <Badge variant={isFree ? "secondary" : "default"}>
          {isFree ? "Free" : "Pro"}
        </Badge>
      </div>
      <Stage key={name} name={name} style={style} />
      <div className="grid grid-cols-6 gap-1.5">
        {STYLES.map((option) => (
          <button
            aria-label={`${option} style`}
            aria-pressed={option === style}
            className={cn(
              "focus-visible:ring-ring/50 flex h-11 items-center justify-center rounded-lg transition-colors outline-none focus-visible:ring-3",
              option === style
                ? "bg-primary/10 text-primary dark:bg-primary/20"
                : "bg-card shadow-edge hover:bg-muted"
            )}
            key={option}
            onClick={() => setStyle(option)}
            title={option}
            type="button"
          >
            {/* Outline is still here, so only the large icon plays. */}
            {FREE_STYLES.has(option) ? (
              <StyleGlyph
                className="size-5"
                name={name}
                variant={option as "outline" | "solid"}
              />
            ) : (
              <ProPreview className="size-5" name={name} style={option} />
            )}
          </button>
        ))}
      </div>
      {style === "outline" && <CliBlock className="mt-auto" name={name} />}
      {/* The registry's command adds the outline, so solid is copied in the library. */}
      {style === "solid" && (
        <div className="mt-auto flex flex-col gap-3">
          <p className="text-muted-foreground font-sans text-sm">
            Solid is free too. Copy it as SVG or code from the library.
          </p>
          <a
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "h-11"
            )}
            href={`/icons?icon=${name}&style=solid`}
          >
            Copy from the library
          </a>
        </div>
      )}
      {!isFree && (
        <div className="mt-auto flex flex-col gap-3">
          <p className="text-muted-foreground font-sans text-sm">
            <span className="text-foreground capitalize">{style}</span> comes
            with Pro, for all{" "}
            <Digits>{PRO.ICONS.toLocaleString("en-US")}</Digits> icons.
          </p>
          <a
            className={cn(buttonVariants({ size: "lg" }), "h-11")}
            href="/pricing"
          >
            Unlock every style
          </a>
        </div>
      )}
    </div>
  );
};

const Playground = () => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("bell");
  const matches = useMemo(() => search(query), [query]);
  const libraryUrl = query.trim()
    ? `/icons?${SEARCH_PARAM}=${encodeURIComponent(query.trim())}`
    : "/icons";

  return (
    <Raised
      caption={
        <>
          {query ? (
            <span>
              <Digits>{matches.length}</Digits>{" "}
              {matches.length === 1 ? "match" : "matches"}
            </span>
          ) : (
            <span>
              <Digits>{ICONS.length}</Digits> free icons to search
            </span>
          )}
          <a
            className="text-foreground hover:text-primary flex shrink-0 items-center gap-1.5 transition-colors"
            href={libraryUrl}
          >
            Open the library
            <ArrowRightIcon aria-hidden="true" className="size-3" />
          </a>
        </>
      }
      captionClassName="font-sans"
      className="mt-14 backdrop-blur-xl"
      panelClassName="overflow-hidden lg:grid lg:grid-cols-[1fr_360px]"
    >
      <div className="flex min-w-0 flex-col gap-3 p-4 sm:p-5">
        <InputGroup className="h-11">
          <InputGroupAddon>
            <MagnifyingGlassIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search free icons"
            autoCapitalize="off"
            autoComplete="off"
            className="[&::-webkit-search-cancel-button]:appearance-none"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “arrow”, “chart” or “cloud”"
            spellCheck="false"
            type="search"
            value={query}
          />
          {query && (
            <InputGroupAddon align="inline-end">
              <InputGroupText className="font-mono">
                {matches.length}
              </InputGroupText>
            </InputGroupAddon>
          )}
        </InputGroup>
        {matches.length > 0 ? (
          // Five rows tall; a longer list of matches scrolls.
          <div className="grid max-h-[336px] flex-1 grid-cols-5 content-start gap-1 overflow-y-auto sm:max-h-[396px] sm:grid-cols-8">
            {matches.map(({ name }) => (
              <button
                aria-label={name.replaceAll("-", " ")}
                aria-pressed={name === selected}
                className={cn(
                  "focus-visible:ring-ring/50 flex h-16 items-center justify-center rounded-xl transition-colors outline-none focus-visible:ring-3 focus-visible:ring-inset sm:h-[76px]",
                  name === selected
                    ? "bg-primary/10 text-primary dark:bg-primary/20"
                    : "hover:bg-muted",
                  !query && "max-sm:nth-[n+26]:hidden"
                )}
                key={name}
                onClick={() => setSelected(name)}
                type="button"
              >
                <HoverIcon className="size-7" name={name} />
              </button>
            ))}
          </div>
        ) : (
          <div className="flex min-h-64 flex-1 flex-col items-center justify-center gap-3 text-center">
            <p className="text-muted-foreground font-sans">
              No free icon is called “{query}”. The library has all{" "}
              <Digits>{PRO.ICONS.toLocaleString("en-US")}</Digits>.
            </p>
            <div className="flex gap-2">
              <Button onClick={() => setQuery("")} variant="outline">
                Clear search
              </Button>
              <a className={buttonVariants()} href={libraryUrl}>
                Search every icon
              </a>
            </div>
          </div>
        )}
      </div>
      <Inspector name={selected} />
    </Raised>
  );
};

export { Playground };
