import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chevron-down",
  node: [
    ["path", { "d": "m19.5 8.25-7.5 7.5-7.5-7.5" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,2,0],"duration":0.5},
};

/**
 * @name ChevronDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChevronDown = createHeroicon(__iconData);

export default ChevronDown;
