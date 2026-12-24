import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bars-4",
  node: [
    ["path", { "d": "M3.75 5.25h16.5" }],
    ["path", { "d": "M3.75 9.75h16.5" }],
    ["path", { "d": "M3.75 14.25h16.5" }],
    ["path", { "d": "M3.75 18.75h16.5" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name Bars4
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Bars4 = createHeroicon(__iconData);

export default Bars4;
