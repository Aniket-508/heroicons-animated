import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "calendar-date-range",
  node: [
    ["path", { "d": "M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" }],
    ["path", {}],
    ["path", {}],
    ["path", {}],
  ],
  animation: {"prop":"opacity","keyframes":[1,0.3,1],"duration":0.4},
};

/**
 * @name CalendarDateRange
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CalendarDateRange = createHeroicon(__iconData);

export default CalendarDateRange;
