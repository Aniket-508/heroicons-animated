import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-down-right",
  node: [
    ["path", { "d": "m4.5 4.5 15 15m0 0V8.25m0 11.25H8.25" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,-3,0],"duration":0.5},
};

/**
 * @name ArrowDownRight
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowDownRight = createHeroicon(__iconData);

export default ArrowDownRight;
