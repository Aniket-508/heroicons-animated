import { useHovered } from "@/components/home/cta-links";
import { HoverIcon } from "@/components/hover-icon";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * The way back to an index from one of its entries ("Back to blog"), at the
 * top of the entry's sidebar where the docs list their first page.
 */
const BackLink = ({ href, label }: { href: string; label: string }) => {
  const { hovered, handlers } = useHovered();

  return (
    <a
      className={cn(
        buttonVariants({ variant: "ghost" }),
        "text-muted-foreground w-full justify-start px-2.5 font-normal"
      )}
      href={href}
      {...handlers}
    >
      <HoverIcon
        className="size-4 shrink-0"
        name="arrow-left"
        playing={hovered}
      />
      {label}
    </a>
  );
};

export { BackLink };
