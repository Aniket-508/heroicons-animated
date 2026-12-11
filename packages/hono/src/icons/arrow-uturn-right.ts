import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-uturn-right",
  node: [
    ["path", { "d": "M21 9H9a6 6 0 0 0 0 12h3" }],
    ["path", { "d": "m15 15 6-6m0 0-6-6m6 6" }],
  ],
  animation: {"prop":"x","keyframes":[0,1.5,0],"duration":0.45},
};

/**
 * @name ArrowUturnRight
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowUturnRight = createHeroicon(__iconData);

export default ArrowUturnRight;
