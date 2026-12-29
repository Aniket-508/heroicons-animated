import { ICONS } from "@heroicons-animated/catalog";
import type { ReactNode } from "react";

import { GetProLink, IconLink } from "@/components/home/cta-links";
import { HoverIcon } from "@/components/hover-icon";
import { Digits } from "@/components/ui/digits";
import { Raised } from "@/components/ui/raised";

const WALL = ICONS.filter((_, index) => index % 4 === 1).slice(0, 72);

const HOME_BODY = (
  <>
    <Digits>{ICONS.length}</Digits> animated icons with sound, free and MIT
    licensed. Pro adds every style, sharp corners, the skill and the MCP server.
  </>
);
const BROWSE = { href: "/icons", label: "Browse icons" };

/**
 * The closing call to action: Get Pro, and a second way on. The home page's
 * words by default; a product page brings its own, and its own second link.
 */
const ProductCta = ({
  title = "Add animated icons to your project",
  body = HOME_BODY,
  secondary = BROWSE,
}: {
  title?: string;
  body?: ReactNode;
  secondary?: { href: string; icon?: string; label: string };
}) => (
  <section className="view-container py-8 sm:py-12">
    <Raised panelClassName="overflow-hidden px-6 py-16 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-[repeat(auto-fill,minmax(56px,1fr))] content-center gap-y-6 [mask-image:radial-gradient(ellipse_at_center,transparent_25%,black_75%)] text-neutral-300 dark:text-neutral-700"
      >
        {WALL.map((icon) => (
          <HoverIcon
            className="size-6 justify-self-center"
            key={icon.name}
            name={icon.name}
          />
        ))}
      </div>
      <div className="pointer-events-none relative flex flex-col items-center">
        <h2 className="heading-section">{title}</h2>
        <p className="text-muted-foreground mt-2 max-w-[440px] font-sans text-base text-balance">
          {body}
        </p>
        <div className="pointer-events-auto mt-6 flex flex-wrap justify-center gap-3">
          <GetProLink />
          <IconLink
            href={secondary.href}
            icon={secondary.icon}
            variant="outline"
          >
            {secondary.label}
          </IconLink>
        </div>
      </div>
    </Raised>
  </section>
);

export { ProductCta };
