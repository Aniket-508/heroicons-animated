import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chevron-double-left",
  node: [
    ["path", { "d": "m18.75 4.5-7.5 7.5 7.5 7.5m-6-15L5.25 12l7.5 7.5" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name ChevronDoubleLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChevronDoubleLeft = createHeroicon(__iconData);

export default ChevronDoubleLeft;
