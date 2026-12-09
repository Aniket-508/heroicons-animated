import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-uturn-left",
  node: [
    ["path", { "d": "M3 9h12a6 6 0 0 1 0 12h-3" }],
    ["path", { "d": "M9 15 3 9m0 0 6-6" }],
  ],
  animation: {"prop":"x","keyframes":[0,-1.5,0],"duration":0.45},
};

/**
 * @name ArrowUturnLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowUturnLeft = createHeroicon(__iconData);

export default ArrowUturnLeft;
