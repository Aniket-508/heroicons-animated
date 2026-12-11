import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-turn-up-left",
  node: [
    ["path", { "d": "M7.49 12 3.74 8.248m0 0 3.75-3.75m-3.75 3.75h16.5V19.5" }],
  ],
  animation: {"prop":"x","keyframes":[0,-2,0],"duration":0.45},
};

/**
 * @name ArrowTurnUpLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowTurnUpLeft = createHeroicon(__iconData);

export default ArrowTurnUpLeft;
