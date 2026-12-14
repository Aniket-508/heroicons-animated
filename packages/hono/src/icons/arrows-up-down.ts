import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrows-up-down",
  node: [
    ["path", { "d": "M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5" }],
    ["path", { "d": "M21 16.5L16.5 21m0 0L12 16.5m4.5 4.5V7.5" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name ArrowsUpDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowsUpDown = createHeroicon(__iconData);

export default ArrowsUpDown;
