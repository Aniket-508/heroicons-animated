import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "calendar-days",
  node: [
    ["path", { "d": "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" }],
    ["path", { "d": "M12 12.75h.008v.008H12v-.008Z" }],
    ["path", { "d": "M14.25 12.75h.008v.008h-.008v-.008Z" }],
    ["path", { "d": "M16.5 12.75h.008v.008H16.5v-.008Z" }],
    ["path", { "d": "M7.5 15h.008v.008H7.5V15Z" }],
    ["path", { "d": "M9.75 15h.008v.008H9.75V15Z" }],
    ["path", { "d": "M12 15h.008v.008H12V15Z" }],
    ["path", { "d": "M14.25 15h.008v.008h-.008V15Z" }],
    ["path", { "d": "M16.5 15h.008v.008H16.5V15Z" }],
    ["path", { "d": "M7.5 17.25h.008v.008H7.5v-.008Z" }],
    ["path", { "d": "M9.75 17.25h.008v.008H9.75v-.008Z" }],
    ["path", { "d": "M12 17.25h.008v.008H12v-.008Z" }],
    ["path", { "d": "M14.25 17.25h.008v.008h-.008v-.008Z" }],
  ],
  animation: {"prop":"opacity","keyframes":[1,0.3,1],"duration":0.4},
};

/**
 * @name CalendarDays
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CalendarDays = createHeroicon(__iconData);

export default CalendarDays;
