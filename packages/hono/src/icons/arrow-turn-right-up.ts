import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-turn-right-up",
  node: [
    ["path", { "d": "m11.99 7.5 3.75-3.75m0 0 3.75 3.75m-3.75-3.75v16.499H4.49" }],
  ],
  animation: {"prop":"y","keyframes":[0,-2,0],"duration":0.45},
};

/**
 * @name ArrowTurnRightUp
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowTurnRightUp = createHeroicon(__iconData);

export default ArrowTurnRightUp;
