import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-long-up",
  node: [
    ["path", { "d": "M8.25 6.75 12 3m0 0 3.75 3.75" }],
    ["path", { "d": "M12 3v18" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,3,0],"duration":0.4},
};

/**
 * @name ArrowLongUp
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowLongUp = createHeroicon(__iconData);

export default ArrowLongUp;
