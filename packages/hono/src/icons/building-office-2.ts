import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "building-office-2",
  node: [
    ["path", { "d": "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21" }],
    ["path", { "d": "M6.75 12.75h.75" }],
    ["path", { "d": "M6.75 9.75h.75" }],
    ["path", { "d": "M6.75 6.75h.75" }],
    ["path", { "d": "M10.5 12.75h.75" }],
    ["path", { "d": "M10.5 9.75h.75" }],
    ["path", { "d": "M10.5 6.75h.75" }],
    ["path", { "d": "M17.25 17h.008v.008h-.008v-.008Z" }],
    ["path", { "d": "M17.25 14h.008v.008h-.008v-.008Z" }],
    ["path", { "d": "M17.25 11h.008v.008h-.008v-.008Z" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.3},
};

/**
 * @name BuildingOffice2
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const BuildingOffice2 = createHeroicon(__iconData);

export default BuildingOffice2;
