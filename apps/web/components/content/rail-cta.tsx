import { GetProLink, IconLink } from "@/components/home/cta-links";
import { PRO } from "@/constants";

/**
 * The compact call to action at the foot of a blog post's or comparison's
 * right rail, under its table of contents.
 */
const RailCta = () => (
  <div className="bg-card text-card-foreground shadow-raised flex flex-col rounded-2xl p-4">
    <p className="text-sm font-medium">Every icon, every style</p>
    <p className="text-muted-foreground mt-1 text-xs text-balance">
      {PRO.ICONS.toLocaleString("en")} animated icons in six styles, with sharp
      corners and a sound for each. One payment, no subscription.
    </p>
    <div className="mt-4 flex flex-col gap-2">
      <GetProLink className="w-full" />
      <IconLink
        className="w-full"
        href="/icons"
        icon="arrow-right"
        trailing
        variant="outline"
      >
        Browse icons
      </IconLink>
    </div>
  </div>
);

export { RailCta };
