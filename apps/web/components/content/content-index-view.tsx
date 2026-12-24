import { useHovered } from "@/components/home/cta-links";
import { HoverIcon } from "@/components/hover-icon";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IndexCard {
  href: string;
  /** A line above the title: a post's date and reading time. */
  eyebrow: string;
  title: string;
  description: string;
}

interface ContentIndexViewProps {
  heading: string;
  /** The heading's second, quieter half. */
  tagline?: string;
  intro: string;
  cards: IndexCard[];
  /** The label of each card's link ("Read post"). */
  action: string;
  /** Lead with the first card at full width, as the blog does its newest post. */
  featured?: boolean;
  /** An RSS feed to subscribe to, linked under the intro. */
  feed?: string;
}

const EntryCard = ({
  card,
  action,
  featured,
}: {
  card: IndexCard;
  action: string;
  featured: boolean;
}) => {
  const { hovered, handlers } = useHovered();

  return (
    <a
      className={cn(
        "bg-card text-card-foreground shadow-raised hover:shadow-floating focus-visible:outline-primary flex flex-col rounded-2xl p-6 transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2",
        featured && "sm:col-span-2 sm:p-8"
      )}
      href={card.href}
      {...handlers}
    >
      <p className="text-muted-foreground font-mono text-xs">{card.eyebrow}</p>
      <h2
        className={cn(
          "mt-3 font-sans font-semibold text-balance",
          featured ? "text-2xl sm:text-3xl" : "text-lg"
        )}
      >
        {card.title}
      </h2>
      <p
        className={cn(
          "text-muted-foreground mt-2 text-pretty",
          featured ? "text-base" : "text-sm"
        )}
      >
        {card.description}
      </p>
      <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium">
        {action}
        <HoverIcon
          className="size-4 shrink-0"
          name="arrow-right"
          playing={hovered}
        />
      </span>
    </a>
  );
};

const FeedLink = ({ href }: { href: string }) => {
  const { hovered, handlers } = useHovered();

  return (
    <a
      className={cn(buttonVariants({ variant: "outline" }), "mt-6 px-3")}
      href={href}
      {...handlers}
    >
      <HoverIcon className="size-4 shrink-0" name="rss" playing={hovered} />
      Subscribe with RSS
    </a>
  );
};

/** The blog's and the comparisons' index: a heading, then a card per entry. */
const ContentIndexView = ({
  heading,
  tagline,
  intro,
  cards,
  action,
  featured = false,
  feed,
}: ContentIndexViewProps) => (
  <section className="view-container pt-16 pb-16 sm:pt-24">
    <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center">
      <h1 className="font-sans text-4xl font-semibold text-balance sm:text-6xl">
        {heading}
        {tagline && (
          <span className="text-neutral-400 dark:text-neutral-500">
            {" "}
            {tagline}
          </span>
        )}
      </h1>
      <p className="text-muted-foreground mt-5 font-sans text-lg text-balance">
        {intro}
      </p>
      {feed && <FeedLink href={feed} />}
    </div>
    <div
      className={cn("grid gap-4 sm:grid-cols-2", !featured && "lg:grid-cols-3")}
    >
      {cards.map((card, index) => (
        <EntryCard
          action={action}
          card={card}
          featured={featured && index === 0}
          key={card.href}
        />
      ))}
    </div>
  </section>
);

export { ContentIndexView };
export type { IndexCard };
