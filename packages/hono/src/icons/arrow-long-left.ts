import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-long-left",
  node: [
    ["path", { "d": "M6.75 15.75 3 12m0 0 3.75-3.75" }],
    ["path", { "d": "M3 12h18" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,3,0],"duration":0.4},
};

/**
 * @name ArrowLongLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowLongLeft = createHeroicon(__iconData);

export default ArrowLongLeft;
