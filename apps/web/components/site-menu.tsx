import {
  ChatBubbleLeftEllipsisIcon,
  EllipsisVerticalIcon,
  SparklesIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon } from "@heroicons/react/24/solid";
import type { ComponentType } from "react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Segmented } from "@/components/ui/segmented";
import { Separator } from "@/components/ui/separator";
import { setSoundMuted, useSoundMuted } from "@/components/ui/sound";
import { ThemePicker, useThemePreference } from "@/components/ui/theme-toggle";
import { TooltipProvider } from "@/components/ui/tooltip";

// The licence row, when `pnpm site` in the Pro repo has pulled Pro into
// `pro/` (see scripts/pull-pro.mjs); the free site has no licences.
const pulled = import.meta.glob<{ LicenceMenuItem: ComponentType }>(
  "../pro/licence.tsx",
  { eager: true }
);
const LicenceMenuItem = Object.values(pulled)[0]?.LicenceMenuItem;

const ROW =
  "hover:bg-muted flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&>svg]:size-4 [&>svg]:shrink-0";

const SETTING = "flex h-10 items-center justify-between gap-3 px-2.5 text-sm";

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

const SOUNDS = ["on", "off"] as const;

/**
 * The header's ⋮ menu: the licence key and sponsoring, ways to reach us, then
 * theme and sound.
 */
const SiteMenu = () => {
  const theme = useThemePreference();
  const muted = useSoundMuted();

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button aria-label="More" size="icon-lg" variant="outline">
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
        {LicenceMenuItem && <LicenceMenuItem />}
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
        <TooltipProvider>
          <div className={SETTING}>
            Theme
            <ThemePicker value={theme} />
          </div>
          <div className={SETTING}>
            Sound
            <Segmented
              label="Interface sounds"
              name={(option) => `Sound ${option}`}
              onChange={(option) => setSoundMuted(option === "off")}
              optionClassName="w-7"
              options={SOUNDS}
              render={(option) =>
                option === "on" ? (
                  <SpeakerWaveIcon aria-hidden="true" className="size-4" />
                ) : (
                  <SpeakerXMarkIcon aria-hidden="true" className="size-4" />
                )
              }
              value={muted ? "off" : "on"}
            />
          </div>
        </TooltipProvider>
      </PopoverContent>
    </Popover>
  );
};

export { SiteMenu };
