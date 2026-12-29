import { HoverIcon, useHoverPlay } from "@/components/hover-icon";
import {
  SoundPicker,
  ThemePicker,
  useThemePreference,
} from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const ROW =
  "hover:bg-muted flex h-9 items-center gap-2.5 rounded-md px-2.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

const SETTING = "flex h-9 items-center justify-between gap-3 px-2.5 text-sm";

// The popover's padding, undone, so dividers run edge to edge.
const DIVIDER = "-mx-1.5 my-1.5 data-horizontal:w-auto";

const SITE_LINKS = [
  { href: "/changelog", icon: "newspaper", label: "Changelog" },
  { href: "/sponsor", icon: "heart", label: "Sponsor" },
];

const CONTACT_LINKS = [
  {
    href: "/contact?topic=feedback",
    icon: "chat-bubble-left-ellipsis",
    label: "Feedback",
  },
  {
    href: "/contact?topic=request",
    icon: "plus-circle",
    label: "Request an icon",
  },
];

/** A link in the menu; its animated icon plays while hovered or focused. */
const MenuRow = ({
  href,
  icon,
  label,
}: {
  href: string;
  icon: string;
  label: string;
}) => {
  const { bind, playing } = useHoverPlay();
  return (
    <a className={ROW} href={href} {...bind}>
      <HoverIcon
        className="text-muted-foreground size-4"
        name={icon}
        playing={playing}
      />
      {label}
    </a>
  );
};

/** Theme and sound, one row each: in the ⋮ menu and the mobile drawer. */
const Preferences = ({ className }: { className?: string }) => {
  const theme = useThemePreference();
  return (
    <TooltipProvider>
      <div className={cn(SETTING, className)}>
        Theme
        <ThemePicker value={theme} />
      </div>
      <div className={cn(SETTING, className)}>
        Sound
        <SoundPicker />
      </div>
    </TooltipProvider>
  );
};

/**
 * The header's ⋮ menu from `md`: the changelog and sponsoring, ways to reach
 * us, then theme and sound. Below `md` the drawer holds the preferences
 * instead.
 */
const SiteMenu = ({ className }: { className?: string }) => {
  const { bind, playing } = useHoverPlay();
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            aria-label="More"
            className={className}
            size="icon"
            variant="outline"
            {...bind}
          >
            <HoverIcon
              className="size-4"
              name="ellipsis-vertical"
              playing={playing}
            />
          </Button>
        }
      />
      <PopoverContent
        align="end"
        className="flex w-72 flex-col p-1.5"
        // Focus moves in only for the keyboard. On a click it would land on
        // the first item before the popup is placed, scrolling the page.
        initialFocus={(openType) => openType === "keyboard"}
      >
        {SITE_LINKS.map((link) => (
          <MenuRow key={link.href} {...link} />
        ))}
        <Separator className={DIVIDER} />
        {CONTACT_LINKS.map((link) => (
          <MenuRow key={link.href} {...link} />
        ))}
        <Separator className={DIVIDER} />
        <Preferences />
      </PopoverContent>
    </Popover>
  );
};

export { Preferences, SiteMenu };
