import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-up",
  node: [
    ["path", { "d": "M4.5 10.5 12 3m0 0 7.5 7.5" }],
    ["path", { "d": "M12 3v18" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,3,0],"duration":0.4},
};

/**
 * @name ArrowUp
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowUp = createHeroicon(__iconData);

export default ArrowUp;
