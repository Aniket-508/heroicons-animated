import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      // Blume sets `--accent` to the brand purple, so shadcn's `bg-accent`
      // would draw violet blocks; a faint wash of the text colour reads as a
      // placeholder in either theme and on the page or a card.
      className={cn("bg-foreground/[0.07] animate-pulse rounded-md", className)}
      data-slot="skeleton"
      {...props}
    />
  );
}

export { Skeleton };
