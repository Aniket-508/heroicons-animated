import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-turn-left-down",
  node: [
    ["path", { "d": "m11.99 16.5-3.75 3.75m0 0L4.49 16.5m3.75 3.75V3.75h11.25" }],
  ],
  animation: {"prop":"y","keyframes":[0,2,0],"duration":0.45},
};

/**
 * @name ArrowTurnLeftDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowTurnLeftDown = createHeroicon(__iconData);

export default ArrowTurnLeftDown;
