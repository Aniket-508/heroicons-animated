import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-long-down",
  node: [
    ["path", { "d": "M15.75 17.25 12 21m0 0-3.75-3.75" }],
    ["path", { "d": "M12 21V3" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,-3,0],"duration":0.4},
};

/**
 * @name ArrowLongDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowLongDown = createHeroicon(__iconData);

export default ArrowLongDown;
