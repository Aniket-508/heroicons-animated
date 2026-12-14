import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "chart-pie",
  node: [
    ["path", { "d": "M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" }],
    ["path", { "d": "M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name ChartPie
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ChartPie = createHeroicon(__iconData);

export default ChartPie;
