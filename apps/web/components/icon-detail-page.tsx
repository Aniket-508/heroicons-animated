import type { ReactNode } from "react";
import { useState } from "react";

import { CliBlock } from "@/components/cli-block";
import { HoverIcon, useHoverPlay } from "@/components/hover-icon";
import { IconGlyph, IconTileGrid } from "@/components/icon-glyph";
import { useIconPreviewState } from "@/components/icon-inspector";
import { IconStatePicker } from "@/components/icon-state-picker";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { buttonVariants } from "@/components/ui/button";
import { Raised } from "@/components/ui/raised";
import { FRAMEWORKS, LINK, PRICING, SITE } from "@/constants";
import { reactComponentName } from "@/lib/kebab-to-pascal";
import type { IconDetail } from "@/lib/site-icons";
import { cn } from "@/lib/utils";

const Detail = ({ term, children }: { term: string; children: ReactNode }) => (
  <div className="flex gap-4 py-2.5">
    <dt className="text-muted-foreground w-24 shrink-0">{term}</dt>
    <dd className="min-w-0">{children}</dd>
  </div>
);

const Section = ({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) => (
  <section className="mt-16">
    <h2 className="mb-5 font-sans text-xl font-semibold">{title}</h2>
    {children}
  </section>
);

/**
 * An icon's own page, after Pikaicons': what it is and what else it's called,
 * the animated icon, how to use it, and the icons near it. Free icons install
 * from npm or the shadcn registry; Pro ones open in the library.
 */
const IconDetailPage = ({ data }: { data: IconDetail }) => {
  const { name, title, pro, keywords, category, related, more } = data;
  const [hovered, setHovered] = useState(false);
  const [state, setState] = useIconPreviewState(name);
  const words = name.replaceAll("-", " ");
  const component = reactComponentName(name);
  const aliases = keywords.filter((keyword) => keyword !== words);
  const getPro = useHoverPlay();
  const openLibrary = useHoverPlay();
  const seeAll = useHoverPlay();

  return (
    <div className="not-prose" data-site-page>
      {!pro && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareSourceCode",
            codeRepository: LINK.GITHUB,
            description: `Animated ${words} icon, free for every major framework`,
            isPartOf: {
              "@type": "SoftwareSourceCode",
              name: SITE.NAME,
              url: SITE.URL,
            },
            keywords: keywords.join(", "),
            license: LINK.LICENSE,
            name: component,
            programmingLanguage: ["TypeScript", "JavaScript"],
          }}
        />
      )}
      <section className="view-container pt-10 pb-16 sm:pt-14">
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
            <BreadcrumbItem>
              <BreadcrumbLink href={`/categories/${category.id}`}>
                {category.label}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="truncate">{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
          <div className="flex min-w-0 flex-col items-start">
            <h1 className="flex items-center gap-3 font-sans text-4xl font-semibold sm:text-5xl">
              {title} icon
              {pro && (
                <Badge className="h-6 px-2.5" variant="pro">
                  Pro
                </Badge>
              )}
            </h1>
            <p className="text-muted-foreground mt-4 max-w-[560px] font-sans text-lg text-balance">
              An animated {words} icon
              {pro
                ? " drawn in Heroicons' style, in six styles with standard or sharp corners."
                : " from Heroicons, free and MIT licensed."}{" "}
              It moves the way the thing it shows does, with a short sound of
              its own, and copies as SVG or code for{" "}
              {FRAMEWORKS.slice(0, 3).join(", ")} and {FRAMEWORKS.length - 3}{" "}
              more.
            </p>
            {aliases.length > 0 && (
              <p className="text-muted-foreground mt-3 font-sans text-sm">
                Also called{" "}
                {aliases.map((alias, index) => (
                  <span key={alias}>
                    {index > 0 &&
                      (index === aliases.length - 1 ? " or " : ", ")}
                    <span className="text-foreground">“{alias}”</span>
                  </span>
                ))}
              </p>
            )}

            <dl className="mt-8 w-full max-w-[560px] divide-y font-sans text-sm">
              <Detail term="Category">
                <a
                  className="hover:text-primary underline underline-offset-4"
                  href={`/categories/${category.id}`}
                >
                  {category.label}
                </a>
              </Detail>
              <Detail term="Size">24 × 24, scales to any size</Detail>
              <Detail term="License">
                {pro ? (
                  <>
                    Pro licence, one payment (
                    <a className="underline underline-offset-4" href="/license">
                      terms
                    </a>
                    )
                  </>
                ) : (
                  <>
                    MIT, free for commercial use (
                    <a className="underline underline-offset-4" href="/license">
                      license
                    </a>
                    )
                  </>
                )}
              </Detail>
              <Detail term="Tags">{keywords.join(", ")}</Detail>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "gap-2 pr-1.5 pl-4"
                )}
                href="/pricing"
                {...getPro.bind}
              >
                <HoverIcon
                  className="size-4"
                  name="sparkles"
                  playing={getPro.playing}
                />
                Get Pro
                <Badge className="bg-primary-foreground/20 text-primary-foreground h-6 rounded-md px-2 font-mono tabular-nums">
                  ${PRICING.PERSONAL}
                </Badge>
              </a>
              <a
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "px-4"
                )}
                href={`/icons?icon=${name}`}
                {...openLibrary.bind}
              >
                Open in the library
                <HoverIcon
                  className="size-4"
                  name="arrow-right"
                  playing={openLibrary.playing}
                />
              </a>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <Raised
              caption={
                <span>
                  {pro ? "outline, standard corners" : "hover to play"}
                </span>
              }
              captionClassName="justify-center"
              panelClassName="aspect-square items-center justify-center"
            >
              <div
                className="flex size-full items-center justify-center"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                <IconGlyph
                  className="size-32"
                  icon={{ name, pro }}
                  playing={hovered}
                  state={state}
                />
              </div>
            </Raised>
            {state && (
              <IconStatePicker name={name} onChange={setState} value={state} />
            )}
          </div>
        </div>

        {!pro && (
          <Section title="Install">
            <div className="flex max-w-[720px] flex-col gap-3">
              <CliBlock name={name} />
              <pre className="bg-muted overflow-x-auto rounded-xl px-4 py-3 font-mono text-sm">
                <code>
                  {`import { ${component} } from "@heroicons-animated/react";\n\n<${component} size={24} />`}
                </code>
              </pre>
            </div>
          </Section>
        )}

        {related.length > 0 && (
          <Section title="Related icons">
            <IconTileGrid icons={related} />
          </Section>
        )}

        {more.length > 0 && (
          <Section title={`More ${category.label.toLowerCase()} icons`}>
            <IconTileGrid icons={more} />
            <a
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "mt-5 px-4"
              )}
              href={`/categories/${category.id}`}
              {...seeAll.bind}
            >
              See all {category.count} {category.label.toLowerCase()} icons
              <HoverIcon
                className="size-4"
                name="arrow-right"
                playing={seeAll.playing}
              />
            </a>
          </Section>
        )}
      </section>
      <SiteFooter />
    </div>
  );
};

export { IconDetailPage };
