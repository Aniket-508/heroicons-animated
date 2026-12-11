import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrows-right-left",
  node: [
    ["path", { "d": "M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5" }],
    ["path", { "d": "M16.5 3L21 7.5m0 0L16.5 12M21 7.5H7.5" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name ArrowsRightLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowsRightLeft = createHeroicon(__iconData);

export default ArrowsRightLeft;
