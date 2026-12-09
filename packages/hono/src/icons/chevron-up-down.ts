import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chevron-up-down",
  node: [
    ["path", { "d": "M8.25 9 12 5.25 15.75 9" }],
    ["path", { "d": "M8.25 15 12 18.75 15.75 15" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name ChevronUpDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChevronUpDown = createHeroicon(__iconData);

export default ChevronUpDown;
