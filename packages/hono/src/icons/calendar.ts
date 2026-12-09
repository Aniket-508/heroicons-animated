import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "calendar",
  node: [
    ["path", { "d": "M6.75 3V5.25M17.25 3V5.25M3 18.75V7.5C3 6.25736 4.00736 5.25 5.25 5.25H18.75C19.9926 5.25 21 6.25736 21 7.5V18.75M3 18.75C3 19.9926 4.00736 21 5.25 21H18.75C19.9926 21 21 19.9926 21 18.75M3 18.75V11.25C3 10.0074 4.00736 9 5.25 9H18.75C19.9926 9 21 10.0074 21 11.25V18.75" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.1,1],"duration":0.4},
};

/**
 * @name Calendar
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Calendar = createHeroicon(__iconData);

export default Calendar;
