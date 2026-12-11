import { cn } from "@/lib/utils";

/**
 * The 24-unit sketchpad keylines: the cross and diagonals, the circles and
 * the three rectangles, at exactly the icon's size, so its geometry lines up
 * with them. Drawn faint in the text colour.
 */
const IconGuide = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={cn(
      "text-foreground pointer-events-none absolute inset-0 size-full",
      className
    )}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeOpacity="0.22"
    strokeWidth={1}
    viewBox="0 0 24 24"
  >
    <path
      d="M12 0V24M0 12H24M0 0 24 24M24 0 0 24"
      vectorEffect="non-scaling-stroke"
    />
    <circle cx="12" cy="12" r="10" vectorEffect="non-scaling-stroke" />
    <circle cx="12" cy="12" r="4" vectorEffect="non-scaling-stroke" />
    <rect
      height="18"
      rx="2.5"
      vectorEffect="non-scaling-stroke"
      width="18"
      x="3"
      y="3"
    />
    <rect
      height="20"
      rx="2.5"
      vectorEffect="non-scaling-stroke"
      width="16"
      x="4"
      y="2"
    />
    <rect
      height="16"
      rx="2.5"
      vectorEffect="non-scaling-stroke"
      width="20"
      x="2"
      y="4"
    />
  </svg>
);

export { IconGuide };
