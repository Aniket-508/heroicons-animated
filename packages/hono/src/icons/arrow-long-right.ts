import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-long-right",
  node: [
    ["path", { "d": "M17.25 8.25 21 12m0 0-3.75 3.75" }],
    ["path", { "d": "M21 12H3" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,-3,0],"duration":0.4},
};

/**
 * @name ArrowLongRight
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowLongRight = createHeroicon(__iconData);

export default ArrowLongRight;
