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
const BROWSE = { href: "/icons", icon: "arrow-right", label: "Browse icons" };

/**
 * The closing call to action: Get Pro, and a second way on. The home page's
 * words by default; a product page brings its own, and its own second link.
 */
const ProductCta = ({
  title = "Make your interface",
  accent = "feel alive.",
  body = HOME_BODY,
  secondary = BROWSE,
}: {
  title?: string;
  /** The purple second line of the title. */
  accent?: string;
  body?: ReactNode;
  secondary?: { href: string; icon: string; label: string };
}) => (
  <section className="view-container py-24">
    <Raised
      caption={
        <p className="w-full text-center font-sans">
          One payment, every future icon included · free icons need no sign-up
        </p>
      }
      panelClassName="overflow-hidden px-6 py-20 text-center"
    >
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
        <h2 className="font-sans text-3xl font-semibold sm:text-5xl">
          {title}
          <br />
          <span className="text-primary">{accent}</span>
        </h2>
        <p className="text-muted-foreground mt-4 max-w-[440px] font-sans text-base text-balance">
          {body}
        </p>
        <div className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3">
          <GetProLink />
          <IconLink
            href={secondary.href}
            icon={secondary.icon}
            trailing={secondary.icon === "arrow-right"}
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
