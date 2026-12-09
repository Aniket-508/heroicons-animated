import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-turn-left-up",
  node: [
    ["path", { "d": "M11.99 7.5 8.24 3.75m0 0L4.49 7.5m3.75-3.75v16.499h11.25" }],
  ],
  animation: {"prop":"y","keyframes":[0,-2,0],"duration":0.45},
};

/**
 * @name ArrowTurnLeftUp
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowTurnLeftUp = createHeroicon(__iconData);

export default ArrowTurnLeftUp;
