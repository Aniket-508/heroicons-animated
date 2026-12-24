import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bars-3",
  node: [
    ["path", { "d": "M3.75 6.75h16.5" }],
    ["path", { "d": "M3.75 12h16.5" }],
    ["path", { "d": "M3.75 17.25h16.5" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name Bars3
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Bars3 = createHeroicon(__iconData);

export default Bars3;
