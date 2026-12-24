import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bars-2",
  node: [
    ["path", { "d": "M3.75 9h16.5" }],
    ["path", { "d": "M3.75 15.75h16.5" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name Bars2
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Bars2 = createHeroicon(__iconData);

export default Bars2;
