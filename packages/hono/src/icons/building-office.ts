import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "building-office",
  node: [
    ["path", { "d": "M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" }],
    ["path", { "d": "M9 12.75h1.5" }],
    ["path", { "d": "M13.5 12.75H15" }],
    ["path", { "d": "M9 9.75h1.5" }],
    ["path", { "d": "M13.5 9.75H15" }],
    ["path", { "d": "M9 6.75h1.5" }],
    ["path", { "d": "M13.5 6.75H15" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.3},
};

/**
 * @name BuildingOffice
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const BuildingOffice = createHeroicon(__iconData);

export default BuildingOffice;
