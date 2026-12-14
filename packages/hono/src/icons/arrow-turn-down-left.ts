import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-turn-down-left",
  node: [
    ["path", { "d": "m7.49 12-3.75 3.75m0 0 3.75 3.75m-3.75-3.75h16.5V4.499" }],
  ],
  animation: {"prop":"x","keyframes":[0,-2,0],"duration":0.45},
};

/**
 * @name ArrowTurnDownLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowTurnDownLeft = createHeroicon(__iconData);

export default ArrowTurnDownLeft;
