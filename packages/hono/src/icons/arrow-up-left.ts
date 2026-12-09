import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-up-left",
  node: [
    ["path", { "d": "m19.5 19.5-15-15m0 0v11.25m0-11.25h11.25" }],
  ],
  animation: {"prop":"scale","keyframes":[1,0.85,1],"duration":0.5},
};

/**
 * @name ArrowUpLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowUpLeft = createHeroicon(__iconData);

export default ArrowUpLeft;
