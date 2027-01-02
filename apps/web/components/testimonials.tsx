import { SectionHeading } from "@/components/home/section-heading";
import { XLogoIcon } from "@/components/icons";
import { TESTIMONIALS } from "@/lib/testimonials";
import type { Testimonial } from "@/lib/testimonials";
import { cn } from "@/lib/utils";

/** One reply: the words, then who said them and where. The whole card opens it on X. */
const TestimonialCard = ({
  testimonial: { handle, id, name, quote },
  className,
  ...props
}: { testimonial: Testimonial } & React.ComponentProps<"a">) => (
  <a
    className={cn(
      "bg-card shadow-raised hover:bg-muted flex flex-col justify-between gap-5 rounded-2xl p-5 font-sans transition-colors",
      className
    )}
    href={`https://x.com/${handle}/status/${id}`}
    rel="noopener noreferrer"
    target="_blank"
    {...props}
  >
    <p className="text-foreground text-base text-pretty">{quote}</p>
    <span className="flex items-end justify-between gap-3">
      <span className="flex min-w-0 items-center gap-2.5">
        <img
          alt=""
          className="size-9 shrink-0 rounded-full"
          height={36}
          loading="lazy"
          src={`/testimonials/${handle}.jpg`}
          width={36}
        />
        <span className="flex min-w-0 flex-col text-sm leading-tight">
          <span className="truncate font-medium">{name}</span>
          <span className="text-shell-fg-faint truncate">@{handle}</span>
        </span>
      </span>
      <XLogoIcon className="text-muted-foreground size-4 shrink-0" />
    </span>
  </a>
);

/** What people replied to the launch post. */
const Testimonials = () => (
  <section className="view-container py-8 sm:py-12">
    <SectionHeading muted="from designers & developers" title="Kind words" />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {TESTIMONIALS.map((testimonial) => (
        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
      ))}
    </div>
  </section>
);

export { TestimonialCard, Testimonials };
