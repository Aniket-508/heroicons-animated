import { ICONS } from "@heroicons-animated/catalog";

import { GetProLink, IconLink, useHovered } from "@/components/home/cta-links";
import { StyleMatrix } from "@/components/home/style-art";
import { HoverIcon } from "@/components/hover-icon";
import { Digits } from "@/components/ui/digits";
import { FRAMEWORKS } from "@/constants";

/** The line over the headline: what's new, a link to it. */
const Announcement = () => {
  const { hovered, handlers } = useHovered();

  return (
    <a
      className="bg-card shadow-edge hover:bg-muted mb-6 flex h-8 items-center gap-2 rounded-full pr-3 pl-1 font-sans text-sm transition-colors"
      href="/mcp"
      {...handlers}
    >
      <span className="bg-primary text-primary-foreground flex h-6 items-center rounded-full px-2 text-xs font-medium">
        New
      </span>
      An MCP server and icon skill for your agent
      <HoverIcon
        className="text-muted-foreground size-3.5"
        name="arrow-right"
        playing={hovered}
      />
    </a>
  );
};

const Hero = () => (
  <section className="view-container grid items-center gap-12 pt-14 pb-16 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16 lg:pt-20 lg:pb-20">
    <div className="flex flex-col items-start">
      <Announcement />
      <h1 className="font-sans text-4xl font-semibold sm:text-6xl">
        Icons that move
        <span className="text-neutral-400 dark:text-neutral-500">
          {" "}
          the way they should.
        </span>
      </h1>
      <p className="text-muted-foreground mt-6 max-w-[520px] font-sans text-lg text-balance">
        <Digits>{ICONS.length}</Digits> Heroicons, each animated by hand to
        move, and sound, like the thing it shows. Free and MIT licensed, for{" "}
        {FRAMEWORKS.slice(0, 3).join(", ")} and{" "}
        <Digits>{FRAMEWORKS.length - 3}</Digits> more stacks.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <GetProLink />
        <IconLink href="/icons" icon="arrow-right" trailing variant="outline">
          Browse icons
        </IconLink>
      </div>
      <p className="text-muted-foreground mt-4 font-sans text-sm">
        No sign-up for the free icons. Pro is one payment, yours for life.
      </p>
    </div>
    <StyleMatrix />
  </section>
);

export { Hero };
