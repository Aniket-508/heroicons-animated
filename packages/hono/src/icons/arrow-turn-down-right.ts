import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-turn-down-right",
  node: [
    ["path", { "d": "m16.49 12 3.75 3.75m0 0-3.75 3.75m3.75-3.75H3.74V4.499" }],
  ],
  animation: {"prop":"x","keyframes":[0,2,0],"duration":0.45},
};

/**
 * @name ArrowTurnDownRight
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowTurnDownRight = createHeroicon(__iconData);

export default ArrowTurnDownRight;
