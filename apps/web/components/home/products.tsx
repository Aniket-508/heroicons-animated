// The three products, side by side: the icon library, the icon-design skill
// and the MCP server. Each card is a link to its page, with a small scene of
// the product at work.
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { useHovered } from "@/components/home/cta-links";
import { StyleGlyph } from "@/components/home/glyph";
import { SectionHeading } from "@/components/home/section-heading";
import { HoverIcon } from "@/components/hover-icon";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const LIBRARY = [
  "bell",
  "heart",
  "rocket-launch",
  "envelope",
  "lock-closed",
  "camera",
  "trash",
  "cog-6-tooth",
  "paper-airplane",
  "magnifying-glass",
  "sparkles",
  "bolt",
];
const CYCLE_MS = 900;

/** One icon after another plays, as if a pointer moved across the grid. */
const LibraryScene = ({ active }: { active: boolean }) => {
  const [lit, setLit] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(
      () => setLit((index) => (index + 1) % LIBRARY.length),
      active ? CYCLE_MS / 2 : CYCLE_MS
    );
    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <div className="grid grid-cols-4 gap-2">
      {LIBRARY.map((name, index) => (
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-xl transition-colors",
            index === lit
              ? "bg-primary/10 text-primary"
              : "text-neutral-800 dark:text-neutral-200"
          )}
          key={name}
        >
          <HoverIcon className="size-6" name={name} playing={index === lit} />
        </span>
      ))}
    </div>
  );
};

/** A prompt, and the icon the skill draws for it on Heroicons' grid. */
const SkillScene = () => (
  <div className="flex w-full flex-col gap-3 px-6">
    <p className="bg-muted ml-auto max-w-[220px] rounded-2xl rounded-br-md px-3 py-2 font-sans text-xs">
      Draw a “cloud upload” icon that matches our set.
    </p>
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="text-foreground relative flex size-20 shrink-0 items-center justify-center rounded-xl border bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[8px_8px]"
      >
        <StyleGlyph
          className="size-14"
          name="cloud-arrow-up"
          variant="outline"
        />
      </span>
      <ul className="text-muted-foreground flex flex-col gap-1 font-mono text-xs">
        <li>24 × 24 grid</li>
        <li>1.5 stroke, round caps</li>
        <li>audit: 0 issues</li>
      </ul>
    </div>
  </div>
);

const RESULTS = [
  { label: "shopping-cart", name: "shopping-cart", pro: false },
  { label: "shopping-bag", name: "shopping-bag", pro: false },
  { label: "shopping-cart · sharp", name: "shopping-cart", pro: true },
  { label: "shopping-bag · duostroke", name: "shopping-bag", pro: true },
];

/** A tool call and the icons it finds. */
const McpScene = ({ active }: { active: boolean }) => (
  <div className="flex w-full flex-col gap-3 px-6 font-mono text-xs">
    <p className="bg-muted rounded-lg px-3 py-2">
      <span className="text-primary">search_icons</span>
      {'({ query: "cart" })'}
    </p>
    <ul className="flex flex-col gap-1">
      {RESULTS.map(({ label, name, pro }, index) => (
        <li
          className="flex h-7 items-center gap-2.5 rounded-lg px-2"
          key={label}
        >
          <HoverIcon
            className="size-4"
            name={name}
            playing={active && index === 0}
          />
          {label}
          {pro && (
            <Badge className="text-2xs ml-auto h-4 px-1.5" variant="secondary">
              PRO
            </Badge>
          )}
        </li>
      ))}
    </ul>
  </div>
);

const Product = ({
  href,
  icon,
  name,
  tag,
  body,
  children,
}: {
  href: string;
  icon: string;
  name: string;
  tag: string;
  body: string;
  children: (active: boolean) => ReactNode;
}) => {
  const { hovered, handlers } = useHovered();

  return (
    <a
      className="group bg-secondary/60 flex flex-col rounded-3xl p-1.5"
      href={href}
      {...handlers}
    >
      <div className="bg-card shadow-raised group-hover:shadow-floating relative flex h-60 items-center justify-center overflow-hidden rounded-2xl transition-shadow">
        {children(hovered)}
      </div>
      <div className="flex flex-1 flex-col px-4 pt-4 pb-3 font-sans">
        <div className="flex items-center gap-2">
          <HoverIcon className="size-5" name={icon} playing={hovered} />
          <h3 className="text-base font-medium">{name}</h3>
          <span className="text-muted-foreground ml-auto font-mono text-xs">
            {tag}
          </span>
        </div>
        <p className="text-muted-foreground mt-2 text-sm">{body}</p>
        <span className="text-foreground mt-4 flex items-center gap-1.5 text-sm font-medium">
          Explore {name}
          <HoverIcon
            className="size-3.5"
            name="arrow-right"
            playing={hovered}
          />
        </span>
      </div>
    </a>
  );
};

const Products = () => (
  <section className="view-container py-24">
    <SectionHeading
      description="Copy an icon from the library, ask your agent to add one, or have it draw the icon that's missing. Same icons, same motion, wherever you work."
      muted="Library, Skill and MCP."
      title="One set of icons, three ways in."
    />
    <div className="grid gap-3 md:grid-cols-3">
      <Product
        body="Every Heroicon, animated and with its sound, to copy as a component for your framework or as plain SVG."
        href="/icons"
        icon="squares-2x2"
        name="Library"
        tag="free + Pro"
      >
        {(active) => <LibraryScene active={active} />}
      </Product>
      <Product
        body="An agent skill that draws new icons in Heroicons' style, aligns the ones you have and traces references into clean SVG."
        href="/skill"
        icon="paint-brush"
        name="Skill"
        tag="Pro"
      >
        {() => <SkillScene />}
      </Product>
      <Product
        body="An MCP server that lets Claude Code, Cursor or VS Code search the icons and add them to your project."
        href="/mcp"
        icon="command-line"
        name="MCP"
        tag="free + Pro"
      >
        {(active) => <McpScene active={active} />}
      </Product>
    </div>
  </section>
);

export { Products };
