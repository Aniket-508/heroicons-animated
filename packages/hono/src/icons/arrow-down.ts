import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-down",
  node: [
    ["path", { "d": "M19.5 13.5 12 21m0 0-7.5-7.5" }],
    ["path", { "d": "M12 21V3" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,-3,0],"duration":0.4},
};

/**
 * @name ArrowDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowDown = createHeroicon(__iconData);

export default ArrowDown;
