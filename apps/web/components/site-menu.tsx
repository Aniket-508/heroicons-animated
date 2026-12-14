import {
  ChatBubbleLeftEllipsisIcon,
  EllipsisVerticalIcon,
  SparklesIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon } from "@heroicons/react/24/solid";
import type { ComponentType } from "react";

import { ThemePicker, useThemePreference } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { setSoundMuted, useSoundMuted } from "@/components/ui/sound";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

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

// The track and options, as the inspector's segmented pickers draw them.
const TRACK =
  "bg-card shadow-edge dark:bg-input/30 h-8 gap-0.5 rounded-lg p-0.5";
const OPTION =
  "text-muted-foreground hover:text-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/90 aria-pressed:hover:text-primary-foreground h-7 min-w-0 rounded-md p-0";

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
            <ToggleGroup
              aria-label="Interface sounds"
              className={TRACK}
              onValueChange={(next: (typeof SOUNDS)[number][]) => {
                // Pressing the chosen option again keeps it: one is always chosen.
                const [chosen] = next;
                if (chosen) {
                  setSoundMuted(chosen === "off");
                }
              }}
              spacing={0}
              value={[muted ? "off" : "on"]}
            >
              {SOUNDS.map((option) => (
                <Tooltip key={option}>
                  <TooltipTrigger
                    render={
                      <ToggleGroupItem
                        aria-label={option}
                        className={cn(OPTION, "w-7")}
                        value={option}
                      />
                    }
                  >
                    {option === "on" ? (
                      <SpeakerWaveIcon aria-hidden="true" className="size-4" />
                    ) : (
                      <SpeakerXMarkIcon aria-hidden="true" className="size-4" />
                    )}
                  </TooltipTrigger>
                  {/* Moving across options opens each at once, without replaying the fade-in. */}
                  <TooltipContent className="data-instant:animate-none">
                    {`Sound ${option}`}
                  </TooltipContent>
                </Tooltip>
              ))}
            </ToggleGroup>
          </div>
        </TooltipProvider>
      </PopoverContent>
    </Popover>
  );
};

export { SiteMenu };
