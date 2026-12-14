import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chevron-double-down",
  node: [
    ["path", { "d": "m4.5 5.25 7.5 7.5 7.5-7.5m-15 6 7.5 7.5 7.5-7.5" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,2,0],"duration":0.5},
};

/**
 * @name ChevronDoubleDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChevronDoubleDown = createHeroicon(__iconData);

export default ChevronDoubleDown;
