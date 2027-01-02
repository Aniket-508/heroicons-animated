import { useEffect, useSyncExternalStore } from "react";
import { useHotkeys } from "react-hotkeys-hook";

import { HoverIcon, useHoverPlay } from "@/components/hover-icon";
import { setSoundMuted, useSoundMuted } from "@/components/ui/sound";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type ThemePreference = "system" | "light" | "dark";

// The localStorage key Blume's pre-paint theme script reads; absent means
// the OS setting.
const THEME_STORAGE_KEY = "blume-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";
const CHANGE_EVENT = "ha-theme-preference";

// A grey track with the chosen option raised on a card, in the foreground
// colour: settings stay neutral and leave the brand purple to actions. In dark
// mode raised means lighter than the track, as cards are darker than it.
const TRACK = "bg-secondary h-8 gap-0.5 rounded-lg p-0.5";
const OPTION =
  "text-muted-foreground hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-[0_1px_2px_rgb(0_0_0/0.08)] dark:aria-pressed:bg-neutral-600 h-7 min-w-0 w-7 rounded-md p-0";

const SOUNDS = ["on", "off"] as const;

const SOUND_ICON = { off: "speaker-x-mark", on: "speaker-wave" };

const THEMES = ["system", "light", "dark"] as const;

const THEME_ICON = {
  dark: "moon",
  light: "sun",
  system: "computer-desktop",
};

/** One option of a picker: its animated icon plays while hovered or focused. */
const PickerOption = ({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) => {
  const { bind, playing } = useHoverPlay();
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <ToggleGroupItem
            aria-label={value}
            className={OPTION}
            value={value}
            {...bind}
          />
        }
      >
        <HoverIcon className="size-4" name={icon} playing={playing} />
      </TooltipTrigger>
      {/* Moving across options opens each at once, without replaying the fade-in. */}
      <TooltipContent className="data-instant:animate-none">
        {label}
      </TooltipContent>
    </Tooltip>
  );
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

/** The saved theme preference, "system" in the server render. */
const useThemePreference = () =>
  useSyncExternalStore(
    subscribePreference,
    readPreference,
    () => "system" as const
  );

/**
 * Keeps the preferences working on every page, whether or not a picker is on
 * screen: D (or Ctrl/⌘ U) flips light and dark, S turns interface sounds on
 * and off, and while the theme is "system" an OS change repaints the page.
 * Call it once, from the header.
 */
const usePreferenceControls = () => {
  const preference = useThemePreference();
  const muted = useSoundMuted();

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

  useHotkeys("s", () => setSoundMuted(!muted), { preventDefault: true });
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
    {THEMES.map((option) => (
      <PickerOption
        icon={THEME_ICON[option]}
        key={option}
        label={`${option.charAt(0).toUpperCase()}${option.slice(1)}`}
        value={option}
      />
    ))}
  </ToggleGroup>
);

/** Interface sounds on and off. */
const SoundPicker = () => {
  const muted = useSoundMuted();
  return (
    <ToggleGroup
      aria-keyshortcuts="S"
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
        <PickerOption
          icon={SOUND_ICON[option]}
          key={option}
          label={`Sound ${option}`}
          value={option}
        />
      ))}
    </ToggleGroup>
  );
};

export { SoundPicker, ThemePicker, usePreferenceControls, useThemePreference };
