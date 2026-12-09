import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chevron-double-up",
  node: [
    ["path", { "d": "m4.5 18.75 7.5-7.5 7.5 7.5" }],
    ["path", { "d": "m4.5 12.75 7.5-7.5 7.5 7.5" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name ChevronDoubleUp
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChevronDoubleUp = createHeroicon(__iconData);

export default ChevronDoubleUp;
