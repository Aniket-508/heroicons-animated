import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "battery-100",
  node: [
    ["path", { "d": "M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21" }],
    ["path", { "d": "M3.75 18h15A2.25 2.25 0 0 0 21 15.75v-6a2.25 2.25 0 0 0-2.25-2.25h-15A2.25 2.25 0 0 0 1.5 9.75v6A2.25 2.25 0 0 0 3.75 18Z" }],
    ["path", { "d": "M4.5 10.5H18V15H4.5v-4.5Z" }],
    ["path", { "d": "M4.5 10.5H18V15H4.5v-4.5Z", "fill": "currentColor", "stroke": "none" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name Battery100
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Battery100 = createHeroicon(__iconData);

export default Battery100;
