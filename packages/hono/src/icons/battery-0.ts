import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "battery-0",
  node: [
    ["path", { "d": "M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M3.75 18h15A2.25 2.25 0 0 0 21 15.75v-6a2.25 2.25 0 0 0-2.25-2.25h-15A2.25 2.25 0 0 0 1.5 9.75v6A2.25 2.25 0 0 0 3.75 18Z" }],
  ],
  animation: {"prop":"opacity","keyframes":[1,0.5,1,0.5,1],"duration":1},
};

/**
 * @name Battery0
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Battery0 = createHeroicon(__iconData);

export default Battery0;
