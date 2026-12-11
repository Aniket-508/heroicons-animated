import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-down-circle",
  node: [
    ["path", { "d": "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" }],
    ["path", { "d": "m9 12.75 3 3m0 0 3-3m-3 3v-7.5" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,2,0],"duration":0.5},
};

/**
 * @name ArrowDownCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowDownCircle = createHeroicon(__iconData);

export default ArrowDownCircle;
