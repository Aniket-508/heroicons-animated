import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chart-bar-square",
  node: [
    ["path", { "d": "M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" }],
    ["path", { "d": "M7.5 14.25v2.25" }],
    ["path", { "d": "M10.5 12v4.5" }],
    ["path", { "d": "M13.5 9.75v6.75" }],
    ["path", { "d": "M16.5 7.5v9" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name ChartBarSquare
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChartBarSquare = createHeroicon(__iconData);

export default ChartBarSquare;
