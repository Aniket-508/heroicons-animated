import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chevron-up",
  node: [
    ["path", { "d": "m4.5 15.75 7.5-7.5 7.5 7.5" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name ChevronUp
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChevronUp = createHeroicon(__iconData);

export default ChevronUp;
