import { useEffect, useState } from "react";

import { GetProLink } from "@/components/home/cta-links";
import { IconGlyph, IconTileGrid } from "@/components/icon-glyph";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { Digits } from "@/components/ui/digits";
import type { CollectionDetail } from "@/lib/site-icons";
import { cn } from "@/lib/utils";

/** Icons in the band above the grid, which take turns playing. */
const PARADE = 8;
const PARADE_MS = 1100;

/** The collection's first icons, playing one after another; any plays on hover. */
const Parade = ({ icons }: { icons: CollectionDetail["icons"] }) => {
  const [step, setStep] = useState(-1);
  const [pointed, setPointed] = useState<number | null>(null);

  useEffect(() => {
    if (
      pointed !== null ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(
      () => setStep((current) => current + 1),
      PARADE_MS
    );
    return () => window.clearInterval(timer);
  }, [pointed]);

  const lit = pointed ?? (step < 0 ? null : step % icons.length);
  return (
    <div className="bg-card shadow-edge grid grid-cols-4 gap-y-6 rounded-3xl px-4 py-8 sm:grid-cols-8 sm:py-10">
      {icons.map((icon, index) => (
        <a
          aria-label={icon.name}
          className="flex justify-center"
          href={`/icons/${icon.name}`}
          key={icon.name}
          onBlur={() => setPointed(null)}
          onFocus={() => setPointed(index)}
          onMouseEnter={() => setPointed(index)}
          onMouseLeave={() => setPointed(null)}
        >
          <IconGlyph
            className="size-10 sm:size-12"
            icon={icon}
            playing={lit === index}
          />
        </a>
      ))}
    </div>
  );
};

/** A collection's page: a few of its icons playing, then all of them. */
const CollectionPage = ({ data }: { data: CollectionDetail }) => {
  const { label, icons, uses, gestures } = data;
  const free = icons.filter((icon) => !icon.pro).length;

  return (
    <div className="not-prose" data-site-page>
      <section className="view-container pt-6 pb-8 sm:pt-10 sm:pb-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="heading-page">{label} icons</h1>
            <p className="text-muted-foreground mt-3 font-sans text-base text-balance sm:text-lg">
              <Digits>{icons.length}</Digits> animated {label} icons, drawn in
              Heroicons&apos; style
              {free > 0 && free < icons.length && (
                <>
                  , <Digits>{free}</Digits> of them free
                </>
              )}
              . Each moves and sounds like the thing it shows.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {free < icons.length && <GetProLink />}
            <a
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "text-base"
              )}
              href="/icons"
            >
              Browse all icons
            </a>
          </div>
        </div>

        <Parade icons={icons.slice(0, PARADE)} />

        <h2 className="heading-section mt-12 mb-4">Every {label} icon</h2>
        <IconTileGrid icons={icons} mark="free" />

        <div className="text-muted-foreground mt-12 grid max-w-3xl gap-4 font-sans text-base text-pretty">
          <h2 className="text-foreground heading-section">About the set</h2>
          <p>
            Every icon here sits on Heroicons&apos; 24 grid with its 1.5 stroke
            and round ends, so a seasonal icon drops into an interface that
            already uses Heroicons without standing out: {uses}.
          </p>
          <p>
            Each one plays a single gesture and comes to rest: {gestures}. Play
            one icon at a time on a page; the rest stay still until they&apos;re
            hovered.
          </p>
          <p>
            The Heroicons among them are free and MIT licensed. The rest are
            Pro, in outline, solid, duostroke, duosolid, contrast and glass,
            with standard or sharp corners and a sound for each, ready to copy
            as SVG or as a component for React, Vue, Svelte and more.
          </p>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
};

export { CollectionPage };
