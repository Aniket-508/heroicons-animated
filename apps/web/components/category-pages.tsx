import { useState } from "react";

import { GetProLink } from "@/components/home/cta-links";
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
import { Raised } from "@/components/ui/raised";
import { Separator } from "@/components/ui/separator";
import type {
  CategoryDetail,
  CategoryOverview,
  IconRef,
} from "@/lib/site-icons";

/** The free or the Pro icons of a category, under a heading as in the library. */
const IconGroup = ({ label, icons }: { label: string; icons: IconRef[] }) => (
  <section aria-label={label}>
    <div className="text-muted-foreground flex items-center gap-3 px-3 pt-3 pb-2 text-sm">
      <h2 className="text-foreground shrink-0 font-medium">{label}</h2>
      <Digits>{icons.length}</Digits>
      <Separator className="flex-1" />
    </div>
    <IconTileGrid flat icons={icons} mark="none" />
  </section>
);

/** One category's page: all its icons, each linking to its own page. */
const CategoryPage = ({ data }: { data: CategoryDetail }) => {
  const { id, label, count, icons } = data;
  const freeIcons = icons.filter((icon) => !icon.pro);
  const proIcons = icons.filter((icon) => icon.pro);
  const free = freeIcons.length;

  return (
    <div className="not-prose" data-site-page>
      <section className="view-container pt-6 pb-8 sm:pt-10 sm:pb-12">
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/icons">Icons</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/categories">Categories</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="truncate">{label}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="heading-page">{label}</h1>
            <p className="text-muted-foreground mt-3 font-sans text-base text-balance">
              <Digits>{count}</Digits> animated icons
              {free > 0 && free < count && (
                <>
                  , <Digits>{free}</Digits> of them free
                </>
              )}
              . Each moves and sounds like the thing it shows.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {proIcons.length > 0 && <GetProLink />}
            <a
              className={buttonVariants({ size: "lg", variant: "outline" })}
              href={`/icons?category=${id}`}
            >
              Open in the library
            </a>
          </div>
        </div>
        {/* One panel, its tiles flat on it, as the library draws them. */}
        <div className="bg-card shadow-raised flex flex-col gap-4 rounded-3xl p-2 sm:p-3">
          {free > 0 && <IconGroup icons={freeIcons} label="Free icons" />}
          {proIcons.length > 0 && (
            <IconGroup icons={proIcons} label="Pro icons" />
          )}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
};

/** A category on /categories: a few of its icons, its name and count under them. */
const CategoryCard = ({ category }: { category: CategoryOverview }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      aria-label={`${category.label}, ${category.count} icons`}
      className="focus-visible:outline-ring rounded-3xl outline-offset-2 focus-visible:outline-2"
      href={`/categories/${category.id}`}
      onBlur={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Raised
        caption={
          <>
            <span className="text-foreground truncate font-medium">
              {category.label}
            </span>
            <Digits className="shrink-0">{category.count}</Digits>
          </>
        }
        captionClassName="pt-2.5 pb-2 font-sans"
        className="hover:bg-secondary transition-colors"
      >
        <div className="text-foreground grid grid-cols-4 gap-y-7 px-3 py-7">
          {category.sample.map((icon) => (
            <IconGlyph
              className="size-6 justify-self-center"
              icon={icon}
              key={icon.name}
              playing={hovered}
            />
          ))}
        </div>
      </Raised>
    </a>
  );
};

/** /categories: every category, each linking to its page. */
const CategoriesPage = ({ data }: { data: CategoryOverview[] }) => {
  const total = data.reduce((sum, { count }) => sum + count, 0);
  return (
    <div className="not-prose" data-site-page>
      <section className="view-container pt-6 pb-8 sm:pt-10 sm:pb-12">
        <div className="mb-6">
          <h1 className="heading-page">Icon categories</h1>
          <p className="text-muted-foreground mt-3 font-sans text-base text-balance">
            <Digits>{total.toLocaleString("en-US")}</Digits> animated icons in{" "}
            <Digits>{data.length}</Digits> categories, from interface and arrows
            to weather, food and finance.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
