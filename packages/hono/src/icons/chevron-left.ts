import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chevron-left",
  node: [
    ["path", { "d": "M15.75 19.5 8.25 12l7.5-7.5" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name ChevronLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChevronLeft = createHeroicon(__iconData);

export default ChevronLeft;
