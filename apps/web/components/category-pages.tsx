import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

import { IconGlyph, IconTileGrid } from "@/components/icon-glyph";
import { SiteFooter } from "@/components/site-footer";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { buttonVariants } from "@/components/ui/button";
import { Digits } from "@/components/ui/digits";
import type { CategoryDetail, CategoryOverview } from "@/lib/site-icons";
import { cn } from "@/lib/utils";

/** One category's page: all its icons, each linking to its own page. */
const CategoryPage = ({ data }: { data: CategoryDetail }) => {
  const { id, label, count, icons } = data;
  const free = icons.filter((icon) => !icon.pro).length;

  return (
    <div className="not-prose" data-site-page>
      <section className="view-container pt-10 pb-16 sm:pt-14">
        <Breadcrumb className="mb-8">
          <BreadcrumbList className="font-mono text-xs">
            <BreadcrumbItem>
              <BreadcrumbLink href="/categories">All categories</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{label}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-sans text-[36px] leading-tight font-semibold tracking-[-0.035em] sm:text-[44px]">
              {label} icons
            </h1>
            <p className="text-muted-foreground mt-3 font-sans text-[17px]">
              <Digits>{count}</Digits> animated {label.toLowerCase()} icons
              {free > 0 && free < count && (
                <>
                  , <Digits>{free}</Digits> of them free
                </>
              )}
              . Each moves and sounds like the thing it shows.
            </p>
          </div>
          <a
            className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}
            href={`/icons?category=${id}`}
          >
            Open in the library
            <ArrowRightIcon aria-hidden="true" />
          </a>
        </div>
        <IconTileGrid icons={icons} />
      </section>
      <SiteFooter />
    </div>
  );
};

/** A category on /categories: its name, count and a few of its icons. */
const CategoryCard = ({ category }: { category: CategoryOverview }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      className="bg-card shadow-edge hover:bg-muted flex flex-col gap-5 rounded-2xl p-5 transition-colors"
      href={`/categories/${category.id}`}
      onBlur={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="text-muted-foreground grid grid-cols-4 gap-4">
        {category.sample.map((icon) => (
          <IconGlyph
            className="size-6 justify-self-center"
            icon={icon}
            key={icon.name}
            playing={hovered}
          />
        ))}
      </div>
      <div className="flex items-baseline justify-between gap-3 font-sans">
        <span className="truncate font-medium">{category.label}</span>
        <Digits className="text-muted-foreground shrink-0 text-sm">
          {category.count}
        </Digits>
      </div>
    </a>
  );
};

/** /categories: every category, each linking to its page. */
const CategoriesPage = ({ data }: { data: CategoryOverview[] }) => {
  const total = data.reduce((sum, { count }) => sum + count, 0);
  return (
    <div className="not-prose" data-site-page>
      <section className="view-container pt-10 pb-16 sm:pt-14">
        <div className="mb-10">
          <h1 className="font-sans text-[36px] leading-tight font-semibold tracking-[-0.035em] sm:text-[44px]">
            Icon categories
          </h1>
          <p className="text-muted-foreground mt-3 font-sans text-[17px]">
            <Digits>{total.toLocaleString("en-US")}</Digits> animated icons in{" "}
            <Digits>{data.length}</Digits> categories, from interface and arrows
            to weather, food and finance.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map((category) => (
            <CategoryCard category={category} key={category.id} />
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
};

export { CategoriesPage, CategoryPage };
