import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bars-3-bottom-right",
  node: [
    ["path", { "d": "M3.75 6.75h16.5" }],
    ["path", { "d": "M3.75 12h16.5" }],
    ["path", { "d": "M12 17.25h8.25" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,2,0],"duration":0.5},
};

/**
 * @name Bars3BottomRight
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Bars3BottomRight = createHeroicon(__iconData);

export default Bars3BottomRight;
