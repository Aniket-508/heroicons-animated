import { cn } from "@/lib/utils";

/**
 * Unit lines from 30 units before the icon to 30 past it, both ways: they
 * spill past the icon's square to fill the box around it, so the keylines
 * sit inside the grid instead of on an island of their own.
 */
const SPILL = 30;
const GRID = Array.from(
  { length: 24 + SPILL * 2 + 1 },
  (_, index) => index - SPILL
)
  .map(
    (at) =>
      `M${at} ${-SPILL}v${24 + SPILL * 2}M${-SPILL} ${at}h${24 + SPILL * 2}`
  )
  .join("");

/**
 * The 24-unit icon grid and its keylines (the square, circle,
 * portrait and landscape rectangles, octagon and diagonals) at exactly the
 * icon's size, so its geometry lines up with them. Drawn faint in the text
 * colour. Put it in a `relative` box the icon's size, inside a container
 * that clips: the grid runs on past the icon to the container's edges.
 */
const IconGuide = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={cn(
      "text-foreground pointer-events-none absolute inset-0 size-full overflow-visible",
      className
    )}
    fill="none"
    stroke="currentColor"
    strokeOpacity="0.22"
    strokeWidth="0.07"
    viewBox="0 0 24 24"
  >
    <path d={GRID} strokeOpacity="0.1" strokeWidth="0.04" />
    <rect height="23.93" width="23.93" x="0.035" y="0.035" />
    <path d="M0 0l24 24M24 0L0 24" />
    <circle cx="12" cy="12" r="10" />
    <rect height="18" rx="4.5" width="18" x="3" y="3" />
    <rect height="20" rx="4.5" width="16" x="4" y="2" />
    <rect height="16" rx="4.5" width="20" x="2" y="4" />
    <path d="M14.546 3.546L20.454 9.454A3.6 3.6 0 0 1 20.454 14.546L14.546 20.454A3.6 3.6 0 0 1 9.454 20.454L3.546 14.546A3.6 3.6 0 0 1 3.546 9.454L9.454 3.546A3.6 3.6 0 0 1 14.546 3.546Z" />
  </svg>
);

export { IconGuide };
