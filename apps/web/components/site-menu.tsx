import {
  ChatBubbleLeftEllipsisIcon,
  EllipsisVerticalIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon } from "@heroicons/react/24/solid";
import type { ComponentType } from "react";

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

// The Pro account row (Sign in, or the account once signed in), when
// `pnpm site` in the Pro repo has pulled Pro into `pro/` (see
// scripts/pull-pro.mjs); the free site has no accounts.
const pulled = import.meta.glob<{
  AccountMenuItem: ComponentType<{ variant?: "row" | "button" }>;
}>("../pro/licence.tsx", { eager: true });
const AccountMenuItem = Object.values(pulled)[0]?.AccountMenuItem;

const ROW =
  "hover:bg-muted flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&>svg]:size-4 [&>svg]:shrink-0";

const SETTING = "flex h-9 items-center justify-between gap-3 px-2.5 text-sm";

// The popover's padding, undone, so dividers run edge to edge.
const DIVIDER = "-mx-1.5 my-1.5 data-horizontal:w-auto";

const LINKS = [
  {
    href: "/contact?topic=feedback",
    icon: ChatBubbleLeftEllipsisIcon,
    label: "Feedback",
  },
  {
    href: "/contact?topic=request",
    icon: SparklesIcon,
    label: "Request an icon",
  },
];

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
 * The header's ⋮ menu from `md`: the Pro account and sponsoring, ways to
 * reach us, then theme and sound. Below `md` the drawer holds the account and
 * the preferences instead.
 */
const SiteMenu = ({ className }: { className?: string }) => (
  <Popover>
    <PopoverTrigger
      render={
        <Button
          aria-label="More"
          className={className}
          size="icon-lg"
          variant="outline"
        >
          <EllipsisVerticalIcon aria-hidden="true" />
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
      {AccountMenuItem && <AccountMenuItem />}
      <a className={ROW} href="/sponsor">
        <HeartIcon aria-hidden="true" className="text-primary" />
        Sponsor
      </a>
      <Separator className={DIVIDER} />
      {LINKS.map(({ href, icon: Icon, label }) => (
        <a className={ROW} href={href} key={href}>
          <Icon aria-hidden="true" className="text-muted-foreground" />
          {label}
        </a>
      ))}
      <Separator className={DIVIDER} />
      <Preferences />
    </PopoverContent>
  </Popover>
);

export { AccountMenuItem, Preferences, SiteMenu };
