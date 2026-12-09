import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrows-pointing-out",
  node: [
    ["path", { "d": "M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9" }],
    ["path", { "d": "M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15" }],
    ["path", { "d": "M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9" }],
    ["path", { "d": "M20.25 20.25h-4.5m4.5 0v-4.5m0 4.5L15 15" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name ArrowsPointingOut
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowsPointingOut = createHeroicon(__iconData);

export default ArrowsPointingOut;
