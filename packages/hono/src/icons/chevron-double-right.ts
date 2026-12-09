import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chevron-double-right",
  node: [
    ["path", { "d": "m5.25 4.5 7.5 7.5-7.5 7.5m6-15 7.5 7.5-7.5 7.5" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,2,0],"duration":0.5},
};

/**
 * @name ChevronDoubleRight
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChevronDoubleRight = createHeroicon(__iconData);

export default ChevronDoubleRight;
