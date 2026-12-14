import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bars-3-center-left",
  node: [
    ["path", { "d": "M3.75 6.75h16.5" }],
    ["path", { "d": "M3.75 12H12" }],
    ["path", { "d": "M3.75 17.25h16.5" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name Bars3CenterLeft
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Bars3CenterLeft = createHeroicon(__iconData);

export default Bars3CenterLeft;
