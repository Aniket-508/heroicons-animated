import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-down-left",
  node: [
    ["path", { "d": "m19.5 4.5-15 15m0 0h11.25m-11.25 0V8.25" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,3,0],"duration":0.5},
};

/**
 * @name ArrowDownLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowDownLeft = createHeroicon(__iconData);

export default ArrowDownLeft;
