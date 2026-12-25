// What Pro adds, just before the prices: the icons beyond Heroicons, in every
// style. Dark in both themes, so the page changes key here.
import { ICONS } from "@heroicons-animated/catalog";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import type { ReactNode } from "react";

import { StyleGlyph } from "@/components/home/glyph";
import { HAS_PRO, ProPreview } from "@/components/home/pro-preview";
import { buttonVariants } from "@/components/ui/button";
import { Digits } from "@/components/ui/digits";
import { PRICING, PRO } from "@/constants";
import { cn } from "@/lib/utils";

const EXTENDED = [
  "astronaut",
  "pizza-cutter",
  "jellyfish",
  "party-popper",
  "alarm-clock",
  "face-cool",
  "skyscraper",
  "git-merge",
  "umbrella",
  "bowling",
  "medical-bag",
  "airplane",
  "circuit-board",
  "snow-globe",
  "sneaker",
  "microphone-stage",
  "flask-conical-check",
  "shopping-basket",
  "penguin",
  "layout-bento",
  "receipt-heart",
  "cookie",
  "caravan",
  "eyedropper-color-plus",
  "ghost",
  "package-trash",
  "target-arrow",
  "clouds",
  "puzzle-piece-check",
  "arcade-machine",
  "shield-star",
  "bed-double",
  "chart-funnel",
  "hand-heart",
  "ship",
  "mushroom",
  "equalizer",
  "crystal-ball",
  "notebook-edit",
  "dog",
];
const FREE = ICONS.filter((_, index) => index % 7 === 0).slice(0, 40);
const WALL_STYLES = [
  "duostroke",
  "duosolid",
  "glass",
  "solid",
  "contrast",
] as const;

const count = (value: number) => (
  <Digits>{value.toLocaleString("en-US")}</Digits>
);

const FACTS: { title: ReactNode; body: string }[] = [
  {
    body: "Drawn on Heroicons' grid and stroke, so they sit beside the free ones.",
    title: <>{count(PRO.NEW_ICONS)} new icons</>,
  },
  {
    body: "Duostroke, duosolid, contrast and glass, on top of outline and solid.",
    title: <>{count(PRO.STYLES.length)} styles for each</>,
  },
  {
    body: "Rounded like Heroicons, or redrawn sharp for a harder-edged interface.",
    title: <>{count(PRO.CORNERS.length)} corner sets</>,
  },
  {
    body: "Every icon, style and sound added later is yours too.",
    title: "Lifetime updates",
  },
];

const ProBand = () => (
  <section className="view-container scroll-mt-16 py-20" id="pro">
    <div className="overflow-hidden rounded-4xl bg-neutral-950 text-white ring-1 ring-white/10">
      <div className="grid lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col items-start justify-center p-7 sm:p-12">
          <h2 className="font-sans text-3xl font-semibold text-balance sm:text-5xl">
            When {ICONS.length} icons aren&apos;t enough,{" "}
            <span className="text-violet-400">
              Pro has {PRO.ICONS.toLocaleString("en-US")}.
            </span>
          </h2>
          <p className="mt-5 max-w-[440px] font-sans text-base text-pretty text-neutral-300">
            The icon you&apos;re missing, in Heroicons&apos; own hand, already
            animated. No second library that almost matches.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 px-6 text-base"
              )}
              href="#pricing"
            >
              Get Pro for ${PRICING.PERSONAL}
            </a>
            <a
              className="group flex h-12 items-center gap-2 px-3 font-sans text-base text-neutral-300 transition-colors hover:text-white"
              href="/icons"
            >
              See every icon
              <ArrowRightIcon
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="grid grid-cols-5 content-center gap-y-7 px-4 pb-8 sm:grid-cols-8 lg:grid-cols-6 lg:py-12 lg:pr-8 xl:grid-cols-8"
        >
          {HAS_PRO
            ? EXTENDED.map((name, index) => (
                <ProPreview
                  className="size-8 justify-self-center text-neutral-200 transition-colors hover:text-violet-400"
                  key={name}
                  name={name}
                  style={WALL_STYLES[index % WALL_STYLES.length]}
                />
              ))
            : FREE.map(({ name }) => (
                <StyleGlyph
                  className="size-8 justify-self-center text-neutral-200"
                  key={name}
                  name={name}
                  variant="solid"
                />
              ))}
        </div>
      </div>
      <dl className="grid gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {FACTS.map(({ title, body }) => (
          <div className="bg-neutral-950 p-6 sm:px-7" key={body}>
            <dt className="font-sans text-base font-medium">{title}</dt>
            <dd className="mt-1.5 font-sans text-sm/relaxed text-neutral-400">
              {body}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export { ProBand };
