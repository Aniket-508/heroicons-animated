import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-uturn-down",
  node: [
    ["path", { "d": "M9 21V9a6 6 0 0 1 12 0v3" }],
    ["path", { "d": "m15 15-6 6m0 0-6-6m6 6" }],
  ],
  animation: {"prop":"y","keyframes":[0,1.5,0],"duration":0.45},
};

/**
 * @name ArrowUturnDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowUturnDown = createHeroicon(__iconData);

export default ArrowUturnDown;
