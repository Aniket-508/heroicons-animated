import type { CategoryId } from "./categories";
import { CORE_ICONS } from "./core-icons";

export const ICON_STYLES = [
  "outline",
  "solid",
  "duotone",
  "tonal",
  "glass",
] as const;

export type IconStyle = (typeof ICON_STYLES)[number];

/** What an icon with states can show, in the order things happen. */
export const ICON_STATES = [
  "idle",
  "waiting",
  "working",
  "failed",
  "done",
] as const;

export type IconState = (typeof ICON_STATES)[number];

/** The icons with states, listed together across their categories. */
export const STATE_ICONS: ReadonlySet<string> = new Set([
  "wrench",
  "lock-closed",
  "command-line",
  "magnifying-glass",
  "sparkles",
  "cpu-chip",
  "code-bracket",
  "globe-alt",
  "circle-stack",
  "document-text",
  "chat-bubble-left-ellipsis",
  "photo",
  "microphone",
  "clock",
  "cloud-arrow-up",
  "cloud-arrow-down",
  "arrow-up-tray",
  "arrow-down-tray",
  "paper-airplane",
  "envelope",
  "folder",
  "credit-card",
  "wifi",
  "shield-check",
]);

export const STATE_CATEGORY = {
  id: "agent-states",
  label: "Agent states",
} as const;

/** `core`: the animated Heroicons. `extended`: icons drawn beyond Heroicons (Pro). */
export type IconSet = "core" | "extended";

/** What a user takes from an icon: its animated component, or its sound. */
export type IconAsset = "motion" | "sound";

export interface CatalogIcon {
  name: string;
  set: IconSet;
  category: CategoryId;
  keywords: readonly string[];
  /** Styles this icon ships in today. */
  styles: readonly IconStyle[];
  /** Whether a sound is designed for this icon. */
  sound: boolean;
}

// The core set ships outline only until the solid animations land.
const CORE_STYLES: readonly IconStyle[] = ["outline"];

export const ICONS: readonly CatalogIcon[] = CORE_ICONS.map((icon) => ({
  ...icon,
  set: "core",
  styles: CORE_STYLES,
  sound: false,
}));

const FREE_STYLE: Record<IconStyle, boolean> = {
  outline: true,
  solid: true,
  duotone: false,
  tonal: false,
  glass: false,
};

/**
 * The one rule for what's free: the animated outline and solid styles of the
 * core set, with the states of the icons that have them. Every other style, the
 * extended set, and every sound need Pro.
 * The site's locks, the Pro endpoints and the CLI all decide access with this.
 */
export const isFree = (
  set: IconSet,
  style: IconStyle,
  asset: IconAsset
): boolean => asset === "motion" && set === "core" && FREE_STYLE[style];

export type { CategoryId } from "./categories";
export { CATEGORIES } from "./categories";
