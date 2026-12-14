import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bars-arrow-down",
  node: [
    ["path", { "d": "M3 4.5h14.25M3 9h9.75M3 13.5h9.75" }],
    ["path", { "d": "M17.25 9v12m0 0-3.75-3.75M17.25 21L21 17.25" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,2,0],"duration":0.5},
};

/**
 * @name BarsArrowDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const BarsArrowDown = createHeroicon(__iconData);

export default BarsArrowDown;
