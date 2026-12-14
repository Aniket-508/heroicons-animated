import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "building-office-2",
  node: [
    ["path", { "d": "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21" }],
    ["path", {}],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.3},
};

/**
 * @name BuildingOffice2
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const BuildingOffice2 = createHeroicon(__iconData);

export default BuildingOffice2;
