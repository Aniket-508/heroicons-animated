import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-right",
  node: [
    ["path", { "d": "M13.5 4.5 21 12m0 0-7.5 7.5" }],
    ["path", { "d": "M21 12H3" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,-3,0],"duration":0.4},
};

/**
 * @name ArrowRight
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowRight = createHeroicon(__iconData);

export default ArrowRight;
