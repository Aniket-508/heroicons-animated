import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "calendar-date-range",
  node: [
    ["path", { "d": "M6.75 2.994v2.25m10.5-2.25v2.25m-14.252 13.5V7.491a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v11.251m-18 0a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25m-18 0v-7.5a2.25 2.25 0 0 1 2.25-2.25h13.5a2.25 2.25 0 0 1 2.25 2.25v7.5" }],
    ["path", { "d": "M12 12.75h.005v.006H12v-.006Z" }],
    ["path", { "d": "M14.25 12.75h2.25" }],
    ["path", { "d": "M7.5 15h4.5" }],
    ["path", { "d": "M14.25 15h.005v.005h-.005v-.005Z" }],
    ["path", { "d": "M16.5 15h.006v.005H16.5v-.005Z" }],
    ["path", { "d": "M7.5 17.25h.005v.005h-.006v-.005Z" }],
    ["path", { "d": "M9.75 17.25h.005v.006H9.75v-.006Z" }],
    ["path", { "d": "M12 17.25h.006v.006h-.006v-.005Z" }],
    ["path", { "d": "M14.25 17.25h.006v.006h-.006v-.006Z" }],
  ],
  animation: {"prop":"opacity","keyframes":[1,0.3,1],"duration":0.4},
};

/**
 * @name CalendarDateRange
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CalendarDateRange = createHeroicon(__iconData);

export default CalendarDateRange;
