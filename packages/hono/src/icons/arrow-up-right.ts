import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-up-right",
  node: [
    ["path", { "d": "m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" }],
  ],
  animation: {"prop":"scale","keyframes":[1,0.85,1],"duration":0.5},
};

/**
 * @name ArrowUpRight
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowUpRight = createHeroicon(__iconData);

export default ArrowUpRight;
