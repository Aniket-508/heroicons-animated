import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-left",
  node: [
    ["path", { "d": "M10.5 19.5 3 12m0 0 7.5-7.5" }],
    ["path", { "d": "M3 12h18" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,3,0],"duration":0.4},
};

/**
 * @name ArrowLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowLeft = createHeroicon(__iconData);

export default ArrowLeft;
