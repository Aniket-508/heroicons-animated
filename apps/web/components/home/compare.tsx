// How the set stands beside the libraries people weigh it against. Facts match
// content/compare/index.mdx, which carries the sources; change them together.
import { ICONS } from "@heroicons-animated/catalog";
import {
  ArrowRightIcon,
  CheckIcon,
  MinusIcon,
} from "@heroicons/react/24/outline";

import { SectionHeading } from "@/components/home/section-heading";
import { Raised } from "@/components/ui/raised";
import { PRICING, PRO, SITE } from "@/constants";
import { cn } from "@/lib/utils";

interface Row {
  name: string;
  href?: string;
  icons: string;
  /** Whether icons ship animated; a word when only some do. */
  animated: boolean | string;
  sound: boolean;
  paid: string;
}

const ROWS: Row[] = [
  {
    animated: true,
    icons: `${ICONS.length} free, ${PRO.ICONS.toLocaleString("en-US")} with Pro`,
    name: SITE.NAME,
    paid: `$${PRICING.PERSONAL} once`,
    sound: true,
  },
  {
    animated: false,
    href: "/compare/lucide",
    icons: "2,000+ free",
    name: "Lucide",
    paid: "None",
    sound: false,
  },
  {
    animated: false,
    href: "/compare/hugeicons",
    icons: "6,000+ free, 66,000+ with Pro",
    name: "Hugeicons",
    paid: "$99 a year",
    sound: false,
  },
  {
    animated: false,
    href: "/compare/pikaicons",
    icons: "900+ free, 6,000+ paid",
    name: "Pika Icons",
    paid: "From $99 once",
    sound: false,
  },
  {
    animated: "Partial",
    href: "/compare/boxicons",
    icons: "1,789 per pack",
    name: "Boxicons",
    paid: "$59 a year or $129 once",
    sound: false,
  },
  {
    animated: true,
    href: "/compare/lucide-animated",
    icons: "469 free",
    name: "lucide-animated",
    paid: "None",
    sound: false,
  },
];

const Mark = ({ value }: { value: boolean | string }) => {
  if (typeof value === "string") {
    return value;
  }
  const Icon = value ? CheckIcon : MinusIcon;
  return (
    <>
      <Icon
        aria-hidden="true"
        className={cn(
          "size-5",
          value ? "text-primary" : "text-neutral-400 dark:text-neutral-600"
        )}
      />
      <span className="sr-only">{value ? "Yes" : "No"}</span>
    </>
  );
};

const CELL = "px-4 py-3.5 text-left font-normal sm:px-5";

const Compare = () => (
  <section className="view-container py-20">
    <SectionHeading muted="Ours don't." title="Most icons sit still.">
      Bigger sets exist, and some are free. If motion and sound matter to your
      product, this is where the difference is.
    </SectionHeading>
    <Raised
      caption={
        <>
          <span>As each project states them, December 2026</span>
          <a
            className="text-foreground hover:text-primary flex shrink-0 items-center gap-1.5 transition-colors"
            href="/compare"
          >
            All comparisons
            <ArrowRightIcon aria-hidden="true" className="size-3" />
          </a>
        </>
      }
      captionClassName="font-sans"
      panelClassName="overflow-x-auto"
    >
      <table className="w-full min-w-[680px] font-sans text-sm">
        <thead>
          <tr className="text-muted-foreground">
            {["Library", "Icons", "Animated", "Sound", "Paid tier"].map(
              (heading) => (
                <th className={CELL} key={heading} scope="col">
                  {heading}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(({ name, href, icons, animated, sound, paid }) => (
            <tr
              className={cn(
                "border-t",
                !href && "bg-primary/8 dark:bg-primary/15"
              )}
              key={name}
            >
              <th className={CELL} scope="row">
                {href ? (
                  <a
                    className="hover:text-primary underline-offset-4 transition-colors hover:underline"
                    href={href}
                  >
                    {name}
                  </a>
                ) : (
                  <span className="font-semibold">{name}</span>
                )}
              </th>
              <td className={CELL}>{icons}</td>
              <td className={CELL}>
                <Mark value={animated} />
              </td>
              <td className={CELL}>
                <Mark value={sound} />
              </td>
              <td className={CELL}>{paid}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Raised>
  </section>
);

export { Compare };
