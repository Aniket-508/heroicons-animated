import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-turn-up-right",
  node: [
    ["path", { "d": "m16.49 12 3.75-3.751m0 0-3.75-3.75m3.75 3.75H3.74V19.5" }],
  ],
  animation: {"prop":"x","keyframes":[0,2,0],"duration":0.45},
};

/**
 * @name ArrowTurnUpRight
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowTurnUpRight = createHeroicon(__iconData);

export default ArrowTurnUpRight;
