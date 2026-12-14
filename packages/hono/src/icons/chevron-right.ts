import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chevron-right",
  node: [
    ["path", { "d": "m8.25 4.5 7.5 7.5-7.5 7.5" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,2,0],"duration":0.5},
};

/**
 * @name ChevronRight
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChevronRight = createHeroicon(__iconData);

export default ChevronRight;
