import {
  ComputerDesktopIcon,
  MoonIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  SunIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useSyncExternalStore } from "react";
import { useHotkeys } from "react-hotkeys-hook";

import { setSoundMuted, useSoundMuted } from "@/components/ui/sound";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type ThemePreference = "system" | "light" | "dark";

// The localStorage key Blume's pre-paint theme script reads; absent means
// the OS setting.
const THEME_STORAGE_KEY = "blume-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";
const CHANGE_EVENT = "ha-theme-preference";

// A grey track with the chosen option raised on a card, in the foreground
// colour: settings stay neutral and leave the brand purple to actions.
const TRACK = "bg-secondary h-8 gap-0.5 rounded-lg p-0.5";
const OPTION =
  "text-muted-foreground hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-[0_1px_2px_rgb(0_0_0/0.08)] dark:aria-pressed:bg-input h-7 min-w-0 w-7 rounded-md p-0";

const SOUNDS = ["on", "off"] as const;

const THEMES = ["system", "light", "dark"] as const;

const THEME_ICON = {
  dark: MoonIcon,
  light: SunIcon,
  system: ComputerDesktopIcon,
};

const readPreference = (): ThemePreference => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
};

const subscribePreference = (onChange: () => void) => {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

/** Paints a theme as Blume's head script does: `data-theme` and the `dark` class. */
const apply = (theme: "light" | "dark") => {
  // Suppress transitions for the swap so every element changes at once.
  const style = document.createElement("style");
  style.append(
    document.createTextNode("*,*::before,*::after{transition:none!important}")
  );
  document.head.append(style);
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle("dark", theme === "dark");
  // Force a style flush before transitions come back.
  // oxlint-disable-next-line no-unused-expressions -- reading forces the flush
  window.getComputedStyle(root).opacity;
  setTimeout(() => style.remove(), 1);
};

const systemTheme = () =>
  window.matchMedia(DARK_QUERY).matches ? "dark" : "light";

/** Saves and paints a preference; "system" follows the OS. */
const setThemePreference = (preference: ThemePreference) => {
  try {
    if (preference === "system") {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    }
  } catch {
    // Storage blocked: the choice holds for this page only.
  }
  apply(preference === "system" ? systemTheme() : preference);
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

/**
 * The saved theme preference, "system" in the server render. While it is
 * "system", an OS change repaints the page. Ctrl/⌘ U or D flips light and dark.
 */
const useThemePreference = () => {
  const preference = useSyncExternalStore(
    subscribePreference,
    readPreference,
    () => "system" as const
  );

  useEffect(() => {
    if (preference !== "system") {
      return;
    }
    const query = window.matchMedia(DARK_QUERY);
    const follow = () => apply(systemTheme());
    query.addEventListener("change", follow);
    return () => query.removeEventListener("change", follow);
  }, [preference]);

  useHotkeys(
    ["ctrl+u", "meta+u", "d"],
    () =>
      setThemePreference(
        document.documentElement.dataset.theme === "dark" ? "light" : "dark"
      ),
    { preventDefault: true }
  );

  return preference;
};

/** System, light and dark, with each option named in a tooltip. */
const ThemePicker = ({ value }: { value: ThemePreference }) => (
  <ToggleGroup
    aria-keyshortcuts="D"
    aria-label="Theme"
    className={TRACK}
    onValueChange={(next) => {
      // Pressing the chosen option again keeps it: one is always chosen.
      const [chosen] = next as ThemePreference[];
      if (chosen) {
        setThemePreference(chosen);
      }
    }}
    spacing={0}
    value={[value]}
  >
    {THEMES.map((option) => {
      const Icon = THEME_ICON[option];
      return (
        <Tooltip key={option}>
          <TooltipTrigger
            render={
              <ToggleGroupItem
                aria-label={option}
                className={OPTION}
                value={option}
              />
            }
          >
            <Icon aria-hidden="true" className="size-4" />
          </TooltipTrigger>
          {/* Moving across options opens each at once, without replaying the fade-in. */}
          <TooltipContent className="data-instant:animate-none">
            {`${option.charAt(0).toUpperCase()}${option.slice(1)}`}
          </TooltipContent>
        </Tooltip>
      );
    })}
  </ToggleGroup>
);

/** Interface sounds on and off. */
const SoundPicker = () => {
  const muted = useSoundMuted();
  return (
    <ToggleGroup
      aria-label="Interface sounds"
      className={TRACK}
      onValueChange={(next) => {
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
                className={OPTION}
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
          <TooltipContent className="data-instant:animate-none">
            {`Sound ${option}`}
          </TooltipContent>
        </Tooltip>
      ))}
    </ToggleGroup>
  );
};

export { setThemePreference, SoundPicker, ThemePicker, useThemePreference };
export type { ThemePreference };
